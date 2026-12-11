import test from 'node:test';
import assert from 'node:assert/strict';
import { getSamplePlan, scenarios } from './scenarios.mjs';

test('the SQL gap is never promoted to claimed résumé experience', () => {
  const plan = getSamplePlan('backend');
  assert.deepEqual(plan.matched, ['Node.js', 'REST APIs']);
  assert.deepEqual(plan.gaps, ['SQL', 'Automated tests']);
  assert.equal(plan.questions.find(question => question.skill === 'SQL').supported, false);
  assert.ok(plan.days.some(day => day.title === 'Practice SQL'));
  assert.doesNotMatch(plan.story, /\bSQL\b|automated tests/iu);
});

test('every sample includes practice for each gap and an evidence-backed line', () => {
  for (const scenario of scenarios) {
    const plan = getSamplePlan(scenario.id);
    assert.equal(plan.matched.length + plan.gaps.length, scenario.required.length);
    assert.ok(plan.questions.every(question => question.supported === plan.matched.includes(question.skill)));
    assert.ok(plan.gaps.every(skill => plan.days.some(day => day.title === 'Practice ' + skill)));
    assert.equal(plan.story, scenario.story);
  }
  assert.throws(() => getSamplePlan('unknown'), RangeError);
});
