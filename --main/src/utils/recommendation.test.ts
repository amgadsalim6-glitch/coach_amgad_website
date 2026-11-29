import test from 'node:test';
import assert from 'node:assert/strict';
import { recommendCoachingPackage } from './recommendation';

test('recommends BASIC for self-guided 45-day plan-only request', () => {
  const result = recommendCoachingPackage({
    goal: 'fat_loss',
    experience: 'advanced',
    followUp: 'self_guided',
    supportLevel: 'plan_only',
    duration: 'short_45',
  });

  assert.equal(result.recommendedPackage, 'BASIC');
  assert.ok(result.reasonsAr.length >= 2);
  assert.ok(result.disclaimerAr.includes('اقتراح مبدئي'));
});

test('recommends PRO for weekly check-ins and 90-day adjustments', () => {
  const result = recommendCoachingPackage({
    goal: 'body_recomposition',
    experience: 'intermediate',
    followUp: 'weekly',
    supportLevel: 'adjustments',
    duration: 'medium_90',
  });

  assert.equal(result.recommendedPackage, 'PRO');
});

test('recommends VIP for daily check-ins, form review, and 135-day duration', () => {
  const result = recommendCoachingPackage({
    goal: 'muscle_gain',
    experience: 'beginner',
    followUp: 'daily',
    supportLevel: 'form_and_direct',
    duration: 'extended_135',
  });

  assert.equal(result.recommendedPackage, 'VIP');
});
