// Zoom frame data: the 3 nested engineering loops + the state.md ledger.
export interface LoopRing {
	id: string
	label: string
	note: string
}

// outermost first — drawn as concentric rectangles
export const loopRings: LoopRing[] = [
	{
		id: 'deploy-loop',
		label: 'LOOP 3 — deploy loop',
		note: 'full user-surface regression check, not just touched files (cross-pipeline trap)',
	},
	{
		id: 'vision-loop',
		label: 'LOOP 2 — developer-vision loop',
		note: 'run as the simulated user from dataset.md: does it match the envisioned input / trajectory / output?',
	},
	{
		id: 'coding-loop',
		label: 'LOOP 1 — agentic-coding loop',
		note: 'read state.md -> plan step -> failing test -> code -> independent verifier -> green',
	},
]

export const ledgerBox = {
	label: 'state.md\n(loss = information ledger)',
	note: 'any loop fails -> append entry (symptom / root cause / fix / GENERALIZATION / KKUU promotion) -> fix the harness, not the agent -> re-run. Read at every session start: a ledgered mistake never repeats.',
}

export const drillNote =
	'proved by regression drills: re-introduce a rejected approach (H2 fuzzy match, naive max+1 ids) -> eval names the divergent step -> ledger entry L2/L3'
