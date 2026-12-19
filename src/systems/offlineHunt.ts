import { getItemTemplate } from '../data/items';
import { MAPS } from '../data/maps';
import { getMonsterTemplate } from '../data/monsters';
import type {
  AiPartyMemberRecord,
  ItemInstance,
  MapId,
  MonsterTemplate,
  PlayerSaveData,
} from '../types/game';
import { computePartyExpBonus } from './aiParty';
import {
  computeItemSellValue,
  shouldAutoPickupDrop,
  shouldAutoSellItem,
} from './autoLoot';
import { awardExperience, calculateEffectiveExp } from './leveling';
import { addItemToInventory, rollMonsterDrops } from './loot';
import { isEphemeralInstanceMap } from './save';
import { computeDerivedStats } from './stats';

/** Minimum away time before offline auto-hunting settles (1 minute) */
export const OFFLINE_HUNT_MIN_SEC = 60;
/** Hard cap for offline auto-hunting duration (12 hours = 43,200 seconds) */
export const OFFLINE_HUNT_MAX_SEC = 12 * 3600;
/** Offline efficiency multiplier relative to active live grinding */
export const OFFLINE_EFFICIENCY = 0.72;

export interface OfflineLootSummaryItem {
  templateId: string;
  name: string;
  quantity: number;
  isExcellent: boolean;
  isRare: boolean;
}

export interface OfflineHuntEstimate {
  mapId: MapId;
  mapName: string;
  spotName: string;
  killsPerHour: number;
  expPerHour: number;
  zenPerHour: number;
  partyBonusPct: number;
}

export interface OfflineHuntSummary {
  rawOfflineSec: number;
  effectiveSec: number;
  wasCapped: boolean;
  mapId: MapId;
  mapName: string;
  spotName: string;
  kills: number;
  expGained: number;
  levelBefore: number;
  levelAfter: number;
  levelsGained: number;
  pointsGained: number;
  zenFromDrops: number;
  zenFromAutoSell: number;
  totalZenGained: number;
  autoSoldCount: number;
  bagItemsAdded: number;
  bagFullSkippedCount: number;
  partyBonusPct: number;
  lootHighlights: OfflineLootSummaryItem[];
}

function resolveOfflineSpot(player: PlayerSaveData): {
  mapId: MapId;
  mapName: string;
  spotName: string;
  monsters: MonsterTemplate[];
} {
  const safeMapId: MapId =
    MAPS[player.mapId] && !isEphemeralInstanceMap(player.mapId)
      ? player.mapId
      : 'lorencia';
  const mapDef = MAPS[safeMapId];
  const normalSpots = mapDef.spots.filter((s) => !s.isBossSpot);
  const candidates = normalSpots.length > 0 ? normalSpots : mapDef.spots;

  // Pick the nearest hunting spot to where the player logged off
  let chosen = candidates[0];
  let bestDistSq = Infinity;
  for (const s of candidates) {
    const dx = s.x - player.x;
    const dy = s.y - player.y;
    const d2 = dx * dx + dy * dy;
    if (d2 < bestDistSq) {
      bestDistSq = d2;
      chosen = s;
    }
  }

  const monsters = chosen.monsterIds.map((id) => getMonsterTemplate(id));
  return {
    mapId: safeMapId,
    mapName: mapDef.name,
    spotName: chosen.name,
    monsters,
  };
}

function computeKillsPerMinute(
  player: PlayerSaveData,
  monsters: MonsterTemplate[]
): number {
  const derived = computeDerivedStats(player);
  const avgPhys = (derived.physAtkMin + derived.physAtkMax) * 0.5;
  const avgMagic = (derived.magicAtkMin + derived.magicAtkMax) * 0.5;
  const baseAtk = Math.max(avgPhys, avgMagic);
  const critMult = 1 + derived.critRate * 0.35 + derived.excRate * 0.55;
  const wingPetMult = 1 + derived.wingDmgBonus + derived.petDmgBonus;
  const effectiveDps = Math.max(
    18,
    baseAtk * Math.max(0.8, derived.attackSpeed) * critMult * wingPetMult * 1.15
  );

  const avgMobHp =
    monsters.reduce((acc, m) => acc + m.maxHp, 0) / Math.max(1, monsters.length);
  const avgMobDef =
    monsters.reduce((acc, m) => acc + m.defense, 0) / Math.max(1, monsters.length);

  // Mitigate DPS slightly by monster defense and add average walking/respawn overhead (2.2s)
  const netDps = Math.max(effectiveDps * 0.28, effectiveDps - avgMobDef * 0.45);
  const secPerKill = Math.max(2.6, avgMobHp / netDps + 2.2);
  const rawKillsPerMin = 60 / secPerKill;

  // Apply offline efficiency and clamp to balanced range (3.5 .. 20 kills/min)
  return Math.max(3.5, Math.min(20, rawKillsPerMin * OFFLINE_EFFICIENCY));
}

export function estimateOfflineRates(
  player: PlayerSaveData,
  aiPartyMembers: ReadonlyArray<Pick<AiPartyMemberRecord, 'classId'>> = []
): OfflineHuntEstimate {
  const { mapId, mapName, spotName, monsters } = resolveOfflineSpot(player);
  const derived = computeDerivedStats(player);
  const partyBonus = computePartyExpBonus(player.classId, aiPartyMembers);
  const killsPerMin = computeKillsPerMinute(player, monsters);
  const killsPerHour = Math.round(killsPerMin * 60);

  const avgExpPerKill =
    monsters.reduce(
      (acc, m) => acc + calculateEffectiveExp(m.exp, player.level, m.level),
      0
    ) / Math.max(1, monsters.length);
  const avgZenPerKill =
    monsters.reduce(
      (acc, m) => acc + (m.zenMin + m.zenMax) * 0.5 * (1 + derived.zenBonusRatio),
      0
    ) / Math.max(1, monsters.length);

  return {
    mapId,
    mapName,
    spotName,
    killsPerHour,
    expPerHour: Math.round(killsPerHour * avgExpPerKill * partyBonus.multiplier),
    zenPerHour: Math.round(killsPerHour * avgZenPerKill),
    partyBonusPct: partyBonus.totalBonusPct,
  };
}

/**
 * Formats an offline duration in Traditional Chinese (e.g., "3 小時 25 分鐘" or "12 小時 0 分鐘").
 */
export function formatOfflineDuration(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  if (hrs > 0) {
    return mins > 0 ? `${hrs} 小時 ${mins} 分鐘` : `${hrs} 小時`;
  }
  return `${Math.max(1, mins)} 分鐘`;
}

/**
 * Computes and directly applies offline auto-hunting rewards to `player` (capped at 12 hours).
 * Returns `null` if offline auto-hunt is disabled or elapsed time is below 60 seconds.
 */
export function settleOfflineAutoHunt(
  player: PlayerSaveData,
  lastSavedAtMs: number,
  nowMs: number = Date.now(),
  aiPartyMembers: ReadonlyArray<Pick<AiPartyMemberRecord, 'classId'>> = [],
  rng: () => number = Math.random
): OfflineHuntSummary | null {
  if (player.autoSettings.offlineHuntEnabled === false) {
    return null;
  }
  if (!Number.isFinite(lastSavedAtMs) || !Number.isFinite(nowMs)) {
    return null;
  }
  const rawOfflineSec = Math.floor((nowMs - lastSavedAtMs) / 1000);
  if (rawOfflineSec < OFFLINE_HUNT_MIN_SEC) {
    return null;
  }

  const wasCapped = rawOfflineSec > OFFLINE_HUNT_MAX_SEC;
  const effectiveSec = Math.min(rawOfflineSec, OFFLINE_HUNT_MAX_SEC);

  const { mapId, mapName, spotName, monsters } = resolveOfflineSpot(player);
  const derived = computeDerivedStats(player);
  const partyBonus = computePartyExpBonus(player.classId, aiPartyMembers);

  const killsPerMin = computeKillsPerMinute(player, monsters);
  const totalKills = Math.max(1, Math.round((effectiveSec / 60) * killsPerMin));

  // 1. EXP & Leveling (chunked so EXP decay updates smoothly if the player levels up mid-session)
  const levelBefore = player.level;
  let totalExpGained = 0;
  let totalLevelsGained = 0;
  let totalPointsGained = 0;

  const chunks = Math.min(24, Math.max(1, Math.ceil(effectiveSec / 1800))); // 30-min steps
  let remainingKills = totalKills;
  for (let c = 0; c < chunks && remainingKills > 0; c++) {
    const stepKills =
      c === chunks - 1 ? remainingKills : Math.max(1, Math.floor(totalKills / chunks));
    remainingKills -= stepKills;

    const avgBaseExp =
      monsters.reduce(
        (acc, m) => acc + calculateEffectiveExp(m.exp, player.level, m.level),
        0
      ) / Math.max(1, monsters.length);
    const stepExp = Math.max(1, Math.round(stepKills * avgBaseExp * partyBonus.multiplier));
    const lvRes = awardExperience(player, stepExp);
    totalExpGained += stepExp;
    totalLevelsGained += lvRes.levelsGained;
    totalPointsGained += lvRes.pointsGained;
  }

  // Restore full HP/MP if player leveled up while offline
  if (totalLevelsGained > 0) {
    const postDerived = computeDerivedStats(player);
    player.hp = postDerived.maxHp;
    player.mp = postDerived.maxMp;
  }

  // 2. Zen & Loot Simulation (bounded drop-roll samples for O(1) instant startup)
  const maxDropSamples = Math.min(totalKills, 160);
  const sampleWeight = totalKills / maxDropSamples;

  let zenFromDrops = 0;
  let zenFromAutoSell = 0;
  let autoSoldCount = 0;
  let bagItemsAdded = 0;
  let bagFullSkippedCount = 0;

  const lootMap = new Map<string, OfflineLootSummaryItem>();

  const recordHighlight = (item: ItemInstance, qty: number): void => {
    const tpl = getItemTemplate(item.templateId);
    const isExcellent = item.excellentAffixes.length > 0;
    const isRare =
      isExcellent ||
      tpl.category === 'jewel' ||
      tpl.category === 'material' ||
      tpl.category === 'skillbook' ||
      tpl.category === 'ticket' ||
      tpl.category === 'box';
    const key = `${item.templateId}:${isExcellent ? 'exc' : 'std'}`;
    const existing = lootMap.get(key);
    if (existing) {
      existing.quantity += qty;
    } else {
      lootMap.set(key, {
        templateId: item.templateId,
        name: isExcellent ? `卓越・${tpl.name}` : tpl.name,
        quantity: qty,
        isExcellent,
        isRare,
      });
    }
  };

  for (let i = 0; i < maxDropSamples; i++) {
    const mob = monsters[i % monsters.length];
    const drops = rollMonsterDrops(mob, player, derived.zenBonusRatio, rng);

    for (const drop of drops) {
      if (drop.zen && drop.zen > 0) {
        if (player.autoSettings.autoLoot && player.autoSettings.lootFilter.zen) {
          zenFromDrops += Math.round(drop.zen * sampleWeight);
        }
        continue;
      }

      if (!drop.item) continue;
      const item = drop.item;
      const tpl = getItemTemplate(item.templateId);

      // Respect player's auto-pickup filter (including ownClassOnly & strict white gear)
      if (!shouldAutoPickupDrop({ item }, player.autoSettings, player.classId)) {
        continue;
      }

      // Respect player's auto-sell rules (including lower combat power & white gear)
      if (shouldAutoSellItem(item, player.autoSettings.autoSell, player)) {
        const scaledCount = Math.max(1, Math.round(sampleWeight * 0.45));
        const sellVal = computeItemSellValue(item) * scaledCount;
        zenFromAutoSell += sellVal;
        autoSoldCount += scaledCount;
        continue;
      }

      // Stackable consumables/jewels/materials scale gracefully across long sessions
      if (
        tpl.category === 'jewel' ||
        tpl.category === 'potion' ||
        tpl.category === 'material' ||
        tpl.category === 'ticket'
      ) {
        // Keep jewel/material scaling generous yet balanced across up to 12 hours
        const scaleFactor =
          tpl.category === 'jewel'
            ? Math.max(1, Math.round(sampleWeight * 0.35))
            : tpl.category === 'potion'
              ? Math.max(1, Math.round(sampleWeight * 0.5))
              : Math.max(1, Math.round(sampleWeight * 0.3));
        item.quantity = Math.max(1, item.quantity * scaleFactor);
      }

      const added = addItemToInventory(player, item);
      if (added) {
        bagItemsAdded += item.quantity;
        recordHighlight(item, item.quantity);
      } else {
        // Bag full: gracefully liquidate non-rare equipment if auto-sell is on, else note skipped
        if (player.autoSettings.autoSell.enabled && tpl.category !== 'jewel') {
          zenFromAutoSell += computeItemSellValue(item);
          autoSoldCount += 1;
        } else {
          bagFullSkippedCount += 1;
        }
      }
    }
  }

  const totalZenGained = zenFromDrops + zenFromAutoSell;
  player.zen += totalZenGained;
  player.killsTotal += totalKills;
  player.playTimeSeconds += effectiveSec;

  const lootHighlights = Array.from(lootMap.values())
    .sort((a, b) => {
      if (a.isRare !== b.isRare) return a.isRare ? -1 : 1;
      if (a.isExcellent !== b.isExcellent) return a.isExcellent ? -1 : 1;
      return b.quantity - a.quantity;
    })
    .slice(0, 12);

  return {
    rawOfflineSec,
    effectiveSec,
    wasCapped,
    mapId,
    mapName,
    spotName,
    kills: totalKills,
    expGained: totalExpGained,
    levelBefore,
    levelAfter: player.level,
    levelsGained: totalLevelsGained,
    pointsGained: totalPointsGained,
    zenFromDrops,
    zenFromAutoSell,
    totalZenGained,
    autoSoldCount,
    bagItemsAdded,
    bagFullSkippedCount,
    partyBonusPct: partyBonus.totalBonusPct,
    lootHighlights,
  };
}
