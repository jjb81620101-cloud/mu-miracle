import { describe, expect, it } from 'vitest';
import { getItemTemplate } from '../src/data/items';
import { getMonsterTemplate } from '../src/data/monsters';
import { GameWorld } from '../src/engine/world';
import {
  acceptClassChangeQuest,
  allocateMasterBranch,
  completeClassChangeQuest,
  recordQuestTokenCollected,
} from '../src/systems/classChange';
import { addItemToInventory, createItemInstance, rollMonsterDrops } from '../src/systems/loot';
import { createNewPlayer } from '../src/systems/save';
import {
  checkSkillBookLearn,
  isSkillLearned,
  learnSkillBookFromInventory,
} from '../src/systems/skillBooks';
import { computeDerivedStats } from '../src/systems/stats';

describe('Skill Book Drops, Simplified Level Learning & 2nd/3rd Job Flow', () => {
  it('drops class skill books from monsters and learns them via inventory click with level-only gate', () => {
    const dk = createNewPlayer('dk');
    // Starter DK knows twisting_slash, does NOT yet know death_stab (req Lv.15)
    expect(isSkillLearned(dk, 'twisting_slash')).toBe(true);
    expect(isSkillLearned(dk, 'death_stab')).toBe(false);

    // Cannot cast unlearned skill in GameWorld
    const world = new GameWorld(dk);
    expect(world.castSkill('death_stab')).toBe(false);

    // Add dropped Death Stab book to inventory
    const book = createItemInstance('book_death_stab');
    addItemToInventory(dk, book);

    // Lv.1 cannot learn Lv.15 book
    const failCheck = checkSkillBookLearn(dk, book);
    expect(failCheck.canLearn).toBe(false);
    expect(failCheck.reason).toContain('Lv.15');

    // Reach Lv.15 (simplified level-only threshold — no extra STR gate!) -> learn succeeds
    dk.level = 15;
    const res = learnSkillBookFromInventory(dk, book.uid);
    expect(res.ok).toBe(true);
    expect(res.skillId).toBe('death_stab');
    expect(isSkillLearned(dk, 'death_stab')).toBe(true);
    expect(dk.skillBar).toContain('death_stab');
    expect(dk.inventory.some((i) => i.uid === book.uid)).toBe(false);

    // Duplicate book cannot be re-learned
    const dupBook = createItemInstance('book_death_stab');
    addItemToInventory(dk, dupBook);
    expect(checkSkillBookLearn(dk, dupBook).alreadyLearned).toBe(true);
    expect(learnSkillBookFromInventory(dk, dupBook.uid).ok).toBe(false);
  });

  it('rolls skill book drops from monsters for the player class', () => {
    const dw = createNewPlayer('dw');
    const hydra = getMonsterTemplate('sea_hydra'); // Boss with 55% book drop chance
    let foundBook = false;
    // Deterministic low RNG sequence triggers boss skill book drop
    const drops = rollMonsterDrops(hydra, dw, 0, () => 0.05);
    for (const d of drops) {
      if (d.item && getItemTemplate(d.item.templateId).category === 'skillbook') {
        foundBook = true;
        expect(getItemTemplate(d.item.templateId).classes).toContain('dw');
      }
    }
    expect(foundBook).toBe(true);
  });

  it('grants 2nd-job exclusive Skill Book at Lv.150 and unlocks 3-branch Master Tree at Lv.400', () => {
    const dk = createNewPlayer('dk');
    dk.level = 150;
    expect(acceptClassChangeQuest(dk).ok).toBe(true);
    recordQuestTokenCollected(dk, 'token_job2');
    recordQuestTokenCollected(dk, 'token_job2');
    recordQuestTokenCollected(dk, 'token_job2');

    const job2Res = completeClassChangeQuest(dk);
    expect(job2Res.ok).toBe(true);
    expect(dk.jobTier).toBe(1);
    // 2nd job DK receives Knight Combo skill book!
    const comboBook = dk.inventory.find((i) => i.templateId === 'book_knight_combo');
    expect(comboBook).toBeDefined();
    expect(learnSkillBookFromInventory(dk, comboBook!.uid).ok).toBe(true);
    expect(isSkillLearned(dk, 'knight_combo')).toBe(true);

    // Advance to Lv.400 3rd Master -> Master Tree unlocks with 5 Master Points
    dk.level = 400;
    expect(acceptClassChangeQuest(dk).ok).toBe(true);
    for (let i = 0; i < 5; i++) recordQuestTokenCollected(dk, 'token_job3');
    const job3Res = completeClassChangeQuest(dk);
    expect(job3Res.ok).toBe(true);
    expect(dk.jobTier).toBe(2);
    expect(dk.masterPoints).toBeGreaterThanOrEqual(5);

    const beforeStats = computeDerivedStats(dk);
    expect(allocateMasterBranch(dk, 'attack')).toBe(true);
    expect(allocateMasterBranch(dk, 'defense')).toBe(true);
    const afterStats = computeDerivedStats(dk);
    expect(afterStats.physAtkMax).toBeGreaterThan(beforeStats.physAtkMax);
    expect(afterStats.defense).toBeGreaterThan(beforeStats.defense);
  });
});
