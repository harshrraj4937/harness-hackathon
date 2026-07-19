export interface HarnessNode {
	id: string
	label: string
	parentId: string | null
	kind: 'root' | 'dir' | 'skill' | 'file' | 'demo'
	note?: string
}

// Mirrors the plugin layout:
// harness/
//   .claude-plugin/plugin.json
//   skills/
//     using-harness/SKILL.md
//     specification-harness/SKILL.md
//     failure-discovery-harness/SKILL.md
//     research-harness/SKILL.md
//     architecture-harness/SKILL.md
//     engineering-harness/SKILL.md   <- proof-of-work
//     evaluation-harness/SKILL.md
//     deployment-harness/SKILL.md
//   references/
//     kkuu-framework.md
//     loss-equals-information.md
//   demo/task-tracker/
//   tldraw-app/
//   docs/superpowers/specs/
export const harnessNodes: HarnessNode[] = [
	{ id: 'root', label: 'harness/', parentId: null, kind: 'root' },

	{ id: 'plugin-json', label: '.claude-plugin/\nplugin.json', parentId: 'root', kind: 'file' },

	{ id: 'skills', label: 'skills/', parentId: 'root', kind: 'dir' },
	{ id: 'using-harness', label: 'using-harness/\nSKILL.md', parentId: 'skills', kind: 'skill', note: 'entrypoint: discovery + KKUU + sequencing' },
	{ id: 'spec-harness', label: 'specification-harness/\nSKILL.md', parentId: 'skills', kind: 'skill', note: 'stage 1' },
	{ id: 'failure-harness', label: 'failure-discovery-harness/\nSKILL.md', parentId: 'skills', kind: 'skill', note: 'stage 2' },
	{ id: 'research-harness', label: 'research-harness/\nSKILL.md', parentId: 'skills', kind: 'skill', note: 'stage 3' },
	{ id: 'arch-harness', label: 'architecture-harness/\nSKILL.md', parentId: 'skills', kind: 'skill', note: 'stage 4' },
	{ id: 'eng-harness', label: 'engineering-harness/\nSKILL.md', parentId: 'skills', kind: 'skill', note: 'stage 5 — PROOF OF WORK' },
	{ id: 'state-md', label: 'state.md', parentId: 'eng-harness', kind: 'file', note: 'loss=information ledger — written per loop run, never repeat a fixed mistake' },
	{ id: 'eval-harness', label: 'evaluation-harness/\nSKILL.md', parentId: 'skills', kind: 'skill', note: 'stage 6' },
	{ id: 'deploy-harness', label: 'deployment-harness/\nSKILL.md', parentId: 'skills', kind: 'skill', note: 'stage 7' },

	{ id: 'references', label: 'references/', parentId: 'root', kind: 'dir' },
	{ id: 'kkuu', label: 'kkuu-framework.md', parentId: 'references', kind: 'file', note: 'the 2x2 gate, per stage boundary' },
	{ id: 'loss-info', label: 'loss-equals-information.md', parentId: 'references', kind: 'file', note: 'state.md ledger schema' },
	{ id: 'adapter', label: 'provider-adapter.md', parentId: 'references', kind: 'file', note: 'ONLY provider-specific file — model-agnostic seam' },

	{ id: 'templates', label: 'templates/', parentId: 'root', kind: 'dir', note: 'dataset.md / failure-modes.md / state.md' },

	{ id: 'demo', label: 'demo/', parentId: 'root', kind: 'dir' },
	{ id: 'task-tracker', label: 'task-tracker/', parentId: 'demo', kind: 'demo', note: 'CLI built end-to-end via engineering-harness' },
	{ id: 'tt-spec', label: 'spec/', parentId: 'task-tracker', kind: 'file', note: 'dataset (8 ex, 50% adversarial) + failure-modes + approaches + ADR' },
	{ id: 'tt-evals', label: 'evals/', parentId: 'task-tracker', kind: 'demo', note: 'replays trajectories, per-failure-mode scoreboard, 8/8 green' },
	{ id: 'tt-state', label: 'state.md', parentId: 'task-tracker', kind: 'demo', note: 'L1-L3 real ledger entries incl. 2 regression drills' },

	{ id: 'tldraw-app', label: 'tldraw-app/', parentId: 'root', kind: 'dir', note: 'this board' },

	{ id: 'docs', label: 'docs/', parentId: 'root', kind: 'dir' },
	{ id: 'specs', label: 'superpowers/specs/', parentId: 'docs', kind: 'file', note: 'this design doc' },
]
