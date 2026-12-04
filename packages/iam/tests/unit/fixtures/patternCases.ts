/**
 * The one table of resource-pattern cases: evaluation, a compiled list and
 * containment each answer every row the same way.
 */
export const PATTERN_CASES: readonly {
  pattern: string;
  name: string;
  matches: boolean;
}[] = [
  { pattern: '*', name: 'srn:project/prj_a/agent/agt_1', matches: true },
  {
    pattern: 'srn:project/prj_a/agent/agt_1',
    name: 'srn:project/prj_a/agent/agt_1',
    matches: true,
  },
  // An ancestor reaches every descendant.
  {
    pattern: 'srn:project/prj_a',
    name: 'srn:project/prj_a/agent/agt_1',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/agent',
    name: 'srn:project/prj_a/agent/agt_1',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/memory_store/mst_1',
    name: 'srn:project/prj_a/memory_store/mst_1/memory/mem_1',
    matches: true,
  },
  // A descendant never reaches its ancestor.
  {
    pattern: 'srn:project/prj_a/agent/agt_1',
    name: 'srn:project/prj_a',
    matches: false,
  },
  // Prefixes stop at a segment boundary.
  {
    pattern: 'srn:project/prj_a',
    name: 'srn:project/prj_ab/agent/agt_1',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_b',
    name: 'srn:project/prj_a/agent/agt_1',
    matches: false,
  },
  // `*` and `?` stay within one segment.
  {
    pattern: 'srn:project/*/agent/*',
    name: 'srn:project/prj_a/agent/agt_1',
    matches: true,
  },
  {
    pattern: 'srn:project/*/agent/*',
    name: 'srn:project/prj_a/tool/tol_1',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_?',
    name: 'srn:project/prj_a/tool/tol_1',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_?',
    name: 'srn:project/prj_ab/tool/tol_1',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_a*',
    name: 'srn:project/prj_a/x/y',
    matches: true,
  },
  {
    pattern: 'srn:project/*1',
    name: 'srn:project/prj_a/agent/agt_1',
    matches: false,
  },
  // `*` as a parent id names the collection across parents.
  {
    pattern: 'srn:project/prj_a/workflow/*/task',
    name: 'srn:project/prj_a/workflow/wfl_1/task/tsk_1',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/workflow/*/task',
    name: 'srn:project/prj_a/workflow/wfl_1',
    matches: false,
  },
  // `**` crosses zero or more segments.
  {
    pattern: 'srn:project/**/memory/*',
    name: 'srn:project/prj_a/memory_store/mst_1/memory/mem_1',
    matches: true,
  },
  {
    pattern: 'srn:**/agent/*',
    name: 'srn:project/prj_a/agent/agt_1',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/**/agent',
    name: 'srn:project/prj_a/agent/agt_1',
    matches: true,
  },
  {
    pattern: 'srn:**/memory/*',
    name: 'srn:project/prj_a/agent/agt_1',
    matches: false,
  },
  // A type in a pattern matches only a type: never an id, a path segment or
  // the `path` node, which a pattern reaches only by naming it.
  {
    pattern: 'srn:project/**/memory/*',
    name: 'srn:project/prj_a/path/memory/notes.md',
    matches: false,
  },
  {
    pattern: 'srn:**/agent',
    name: 'srn:project/prj_a/collection/col_1/collection_item/agent',
    matches: false,
  },
  {
    pattern: 'srn:project/*/*/agent',
    name: 'srn:project/prj_a/path/agent',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_a/*/docs',
    name: 'srn:project/prj_a/path/docs/a.md',
    matches: false,
  },
  {
    pattern: 'srn:**/path/memory',
    name: 'srn:project/prj_a/path/memory/notes.md',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/path/**/notes.md',
    name: 'srn:project/prj_a/path/a/memory/notes.md',
    matches: true,
  },
  // Encoded path segments: `%2A` is a literal, `?` one unit.
  {
    pattern: 'srn:project/prj_a/path/a%2Ab',
    name: 'srn:project/prj_a/path/a%2Ab',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/path/a%2Ab',
    name: 'srn:project/prj_a/path/axb',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_a/path/a?b',
    name: 'srn:project/prj_a/path/a%20b',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/path/docs',
    name: 'srn:project/prj_a/path/docs/a.md',
    matches: true,
  },
  // A path glob stays in its segment; `**` crosses directories.
  {
    pattern: 'srn:project/prj_a/path/reports/*.pdf',
    name: 'srn:project/prj_a/path/reports/q1.pdf',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/path/reports/*.pdf',
    name: 'srn:project/prj_a/path/reports/2026/q1.pdf',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_a/path/reports/**/*.pdf',
    name: 'srn:project/prj_a/path/reports/q1.pdf',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/path/reports/**/*.pdf',
    name: 'srn:project/prj_a/path/reports/2026/q1.pdf',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/path/reports/**/*.pdf',
    name: 'srn:project/prj_a/path/drafts/q1.pdf',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_a/path/reports/**/*.pdf',
    name: 'srn:project/prj_a/path/reports/2026/q1.txt',
    matches: false,
  },
  // A `**` before the alias root stops at it: only a pattern naming `path`
  // reaches path segments.
  {
    pattern: 'srn:project/prj_a/**/q1.pdf',
    name: 'srn:project/prj_a/path/reports/2026/q1.pdf',
    matches: false,
  },
  {
    pattern: 'srn:**/reports/*',
    name: 'srn:project/prj_a/path/reports/q1.pdf',
    matches: false,
  },
  {
    pattern: 'srn:**/path/reports/*',
    name: 'srn:project/prj_a/path/reports/q1.pdf',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/**/path/2026/*.pdf',
    name: 'srn:project/prj_a/path/reports/2026/q1.pdf',
    matches: false,
  },
  // A percent-encoded segment is literal; a non-canonical one names nothing.
  {
    pattern: 'srn:project/prj_a/path/drafts/what%3F.md',
    name: 'srn:project/prj_a/path/drafts/what%3F.md',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/path/drafts/what%3F.md',
    name: 'srn:project/prj_a/path/drafts/whatX.md',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_a/path/drafts/what?.md',
    name: 'srn:project/prj_a/path/drafts/whatX.md',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/path/a%2Fb',
    name: 'srn:project/prj_a/path/a/b',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_a/path/%41',
    name: 'srn:project/prj_a/path/A',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_a/path/caf%C3%A9',
    name: 'srn:project/prj_a/path/caf%C3%A9',
    matches: true,
  },
  // `?` is one character, however many bytes encode it.
  {
    pattern: 'srn:project/prj_a/path/caf?',
    name: 'srn:project/prj_a/path/caf%C3%A9',
    matches: true,
  },
  {
    pattern: 'srn:project/prj_a/path/caf??',
    name: 'srn:project/prj_a/path/caf%C3%A9',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_a/path/%F0%9F%98%80?',
    name: 'srn:project/prj_a/path/%F0%9F%98%80%09',
    matches: true,
  },
  // An escape that is not a whole character names nothing.
  {
    pattern: 'srn:project/prj_a/path/caf%C3?',
    name: 'srn:project/prj_a/path/caf%C3%A9',
    matches: false,
  },
  {
    pattern: 'srn:project/prj_a/path/caf*%A9',
    name: 'srn:project/prj_a/path/caf%C3%A9',
    matches: false,
  },
  // Paths are case-sensitive.
  {
    pattern: 'srn:project/prj_a/path/Reports',
    name: 'srn:project/prj_a/path/reports/q1.pdf',
    matches: false,
  },
  // A malformed pattern reaches nothing.
  { pattern: 'srn:project/**', name: 'srn:project/prj_a', matches: false },
  { pattern: 'project/prj_a', name: 'srn:project/prj_a', matches: false },
];
