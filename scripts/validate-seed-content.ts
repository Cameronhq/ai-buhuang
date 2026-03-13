/**
 * Validates seed content against quality rules.
 *
 * Checks:
 * - All jobs have at least 5 cases
 * - No hoursSavedPerWeek > 15 or < 0.5
 * - No descriptions < 30 chars
 * - No banned ad words (赋能, 助力, 颠覆, 革命性, AI替代)
 * - No duplicate workflowNames within the same job
 *
 * Run: npx tsx scripts/validate-seed-content.ts
 */

import { SEED_CASES, type SeedCase } from './generate-seed-content';

const BANNED_WORDS = ['赋能', '助力', '颠覆', '革命性', 'AI替代'];
const MIN_CASES_PER_JOB = 5;
const MAX_HOURS_SAVED = 15;
const MIN_HOURS_SAVED = 0.5;
const MIN_DESC_LENGTH = 30;

interface ValidationError {
  index: number;
  job_title: string;
  workflow_name: string;
  rule: string;
  detail: string;
}

function validate(cases: SeedCase[]): ValidationError[] {
  const errors: ValidationError[] = [];

  // Per-case checks
  cases.forEach((c, i) => {
    const ctx = { index: i, job_title: c.job_title, workflow_name: c.workflow_name };

    if (c.hours_saved_per_week > MAX_HOURS_SAVED) {
      errors.push({
        ...ctx,
        rule: 'hours_saved_max',
        detail: `hours_saved_per_week = ${c.hours_saved_per_week}, max allowed = ${MAX_HOURS_SAVED}`,
      });
    }

    if (c.hours_saved_per_week < MIN_HOURS_SAVED) {
      errors.push({
        ...ctx,
        rule: 'hours_saved_min',
        detail: `hours_saved_per_week = ${c.hours_saved_per_week}, min allowed = ${MIN_HOURS_SAVED}`,
      });
    }

    if (c.before_desc.length < MIN_DESC_LENGTH) {
      errors.push({
        ...ctx,
        rule: 'before_desc_length',
        detail: `before_desc length = ${c.before_desc.length}, min = ${MIN_DESC_LENGTH}`,
      });
    }

    if (c.after_desc.length < MIN_DESC_LENGTH) {
      errors.push({
        ...ctx,
        rule: 'after_desc_length',
        detail: `after_desc length = ${c.after_desc.length}, min = ${MIN_DESC_LENGTH}`,
      });
    }

    const textToCheck = [c.before_desc, c.after_desc, c.workflow_name].join(' ');
    for (const word of BANNED_WORDS) {
      if (textToCheck.includes(word)) {
        errors.push({
          ...ctx,
          rule: 'banned_word',
          detail: `contains banned ad word: "${word}"`,
        });
      }
    }

    if (c.time_after >= c.time_before) {
      errors.push({
        ...ctx,
        rule: 'time_order',
        detail: `time_after (${c.time_after}) >= time_before (${c.time_before})`,
      });
    }

    if (c.steps.length < 2) {
      errors.push({
        ...ctx,
        rule: 'min_steps',
        detail: `only ${c.steps.length} step(s), minimum 2 required`,
      });
    }
  });

  // Job coverage check
  const jobCounts = new Map<string, number>();
  cases.forEach((c) => {
    jobCounts.set(c.job_title, (jobCounts.get(c.job_title) || 0) + 1);
  });

  jobCounts.forEach((count, job) => {
    if (count < MIN_CASES_PER_JOB) {
      errors.push({
        index: -1,
        job_title: job,
        workflow_name: '',
        rule: 'min_cases_per_job',
        detail: `only ${count} case(s), minimum ${MIN_CASES_PER_JOB} required`,
      });
    }
  });

  // Duplicate workflow names within the same job
  const seen = new Map<string, Set<string>>();
  cases.forEach((c, i) => {
    if (!seen.has(c.job_title)) seen.set(c.job_title, new Set());
    const s = seen.get(c.job_title)!;
    if (s.has(c.workflow_name)) {
      errors.push({
        index: i,
        job_title: c.job_title,
        workflow_name: c.workflow_name,
        rule: 'duplicate_workflow',
        detail: `duplicate workflow_name within same job_title`,
      });
    }
    s.add(c.workflow_name);
  });

  return errors;
}

// ── Main ───────────────────────────────────────────────────

console.log('=== AI不慌 Seed Content Validation ===\n');
console.log(`Total cases: ${SEED_CASES.length}`);

const jobCounts = new Map<string, number>();
SEED_CASES.forEach((c) => {
  jobCounts.set(c.job_title, (jobCounts.get(c.job_title) || 0) + 1);
});

console.log(`\nJob distribution (${jobCounts.size} job titles):`);
const sortedJobs = [...jobCounts.entries()].sort((a, b) => b[1] - a[1]);
for (const [job, count] of sortedJobs) {
  const status = count >= MIN_CASES_PER_JOB ? '✓' : '✗';
  console.log(`  ${status} ${job}: ${count}`);
}

const errors = validate(SEED_CASES);

if (errors.length === 0) {
  console.log('\n✓ All validation checks passed!');
  process.exit(0);
} else {
  console.log(`\n✗ Found ${errors.length} validation error(s):\n`);

  const byRule = new Map<string, ValidationError[]>();
  errors.forEach((e) => {
    if (!byRule.has(e.rule)) byRule.set(e.rule, []);
    byRule.get(e.rule)!.push(e);
  });

  byRule.forEach((errs, rule) => {
    console.log(`[${rule}] (${errs.length} error(s))`);
    errs.forEach((e) => {
      if (e.index >= 0) {
        console.log(`  #${e.index} ${e.job_title} / ${e.workflow_name}`);
      } else {
        console.log(`  ${e.job_title}`);
      }
      console.log(`    → ${e.detail}`);
    });
    console.log('');
  });

  process.exit(1);
}
