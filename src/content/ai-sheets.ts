/**
 * The sheets on /ai: word-for-word excerpts (Markdown markers removed) of the public, illustrative
 * example in github.com/Irguing/ai-dev-workflow. tests/unit/ai-sheets.test.ts checks them against
 * the files. Never paraphrase here: a sheet is evidence, the step text is the explanation.
 */
export type SheetTone = 'head' | 'ok' | 'dim' | 'cmd' | 'bad' | 'del' | 'add'
export type SheetLine = { text: string; tone?: SheetTone }
export type AiSheet = { file: 'spec.md' | 'plan.md' | 'handoff.md' | 'review.md'; terminal?: boolean; lines: SheetLine[] }

export const EXAMPLE_URL = 'https://github.com/Irguing/ai-dev-workflow/blob/main/examples/marketplace-sync'

export const aiSheets: AiSheet[] = [
  {
    file: 'spec.md',
    lines: [
      { text: '# Spec: marketplace listing sync', tone: 'head' },
      { text: '- Status: approved', tone: 'ok' },
      { text: '' },
      { text: '## Scope', tone: 'head' },
      { text: 'Out (on purpose):' },
      { text: '- Marketplace messaging. A separate spec, because it involves customer data.' },
      { text: '- Currency conversion. The marketplace lists in one currency and we only publish items priced in it.' },
    ],
  },
  {
    file: 'plan.md',
    lines: [
      { text: "### Task 3: ListingBuilder refuses items it can't price", tone: 'head' },
      { text: '' },
      { text: '- [ ] Step 1: Failing test' },
      { text: '- [ ] Step 2: Run it, see it fail' },
      { text: '- [ ] Step 3: Implementation. Compare against the marketplace currency passed in, never against a hard-coded value.' },
    ],
  },
  {
    file: 'handoff.md',
    lines: [
      { text: '- From: planning agent' },
      { text: '- To: building agent' },
      { text: '' },
      { text: '## 0. Before you write a line', tone: 'head' },
      { text: '1. AGENTS.md, especially §2 (no core changes) and §7 (when to stop).' },
      { text: '2. spec.md and tasks 3-4 of plan.md.' },
      { text: '' },
      { text: '## 3. Known traps', tone: 'head' },
      { text: '2. The marketplace returns HTTP 200 with an error body for some validation failures. Check the body, not just the status.' },
    ],
  },
  {
    file: 'plan.md',
    terminal: true,
    lines: [
      { text: 'vendor/bin/phpunit --filter test_an_item_priced_in_another_currency', tone: 'cmd' },
      { text: '' },
      { text: 'Expected: FAIL, Class "ListingBuilder" not found', tone: 'bad' },
    ],
  },
  {
    file: 'review.md',
    lines: [
      { text: 'Tasks 3-4 accepted with 2 corrections. The rest goes in as delivered.' },
      { text: '' },
      { text: '## 1. The currency check says one thing and does another', tone: 'head' },
      { text: 'Where: src/marketplace/ListingBuilder.php:48', tone: 'dim' },
      { text: "if (strtoupper($item->currency) !== 'EUR') {", tone: 'del' },
      { text: 'if (strtoupper($item->currency) !== strtoupper($this->marketplaceCurrency)) {', tone: 'add' },
    ],
  },
  {
    file: 'review.md',
    terminal: true,
    lines: [
      { text: 'Task 2 closed and verified: migration 004 applied, suite at 41 tests.', tone: 'ok' },
      { text: '' },
      { text: 'Test that proves it: add test_the_currency_rule_follows_the_marketplace with a GBP marketplace and a GBP item. It must fail before the fix and pass after.', tone: 'dim' },
    ],
  },
]
