export interface PipelineStage {
	id: string
	label: string
	note: string
}

// High-level: Project Idea -> 7 harness stages -> feedback loop back to Failure Discovery
export const pipelineStages: PipelineStage[] = [
	{ id: 'idea', label: 'Project Idea', note: 'the thing you want to build' },
	{ id: 'spec', label: 'Specification\nHarness', note: 'dataset.md: input / trajectory / output, 20-200 simulated users' },
	{ id: 'failure', label: 'Failure Discovery\nHarness', note: 'failure-modes.md — business-defined, not just errors' },
	{ id: 'research', label: 'Research\nHarness', note: 'literature-review.md + approaches.md per failure mode' },
	{ id: 'arch', label: 'Architecture\nHarness', note: 'ADRs — resolves trade-offs between colliding approaches' },
	{ id: 'eng', label: 'Engineering\nHarness', note: '3 nested loops: agentic-coding / dev-experience / deploy, writes state.md' },
	{ id: 'eval', label: 'Evaluation\nHarness', note: 'replays dataset.md trajectories, scores pass/fail per failure mode' },
	{ id: 'deploy', label: 'Deployment\nHarness', note: 'ships + monitors; new regressions become new failure modes' },
]

// cross-cutting strip under the pipeline: the KKUU gate applied at EVERY stage boundary
export const kkuuGate = {
	label: 'KKUU GATE — applied at every stage boundary (not once per project)',
	note: 'KK -> invariant · KU -> research · UK -> detection · UU -> fault tolerance. Objective is not emptying UU; it is riding slower where potholes might be.',
}

// the model-agnostic seam
export const adapterStrip = {
	label: 'PROVIDER ADAPTER — the only provider-specific file',
	note: 'skills are plain markdown + file conventions; new agent (Claude Code / Codex / Cursor / human) = one adapter row, zero skill changes. The abstraction survives model churn.',
}

// sequential edges idea->spec->failure->...->deploy, plus the feedback loop deploy->failure
export const pipelineEdges: Array<{ from: string; to: string; label?: string; feedback?: boolean }> = [
	{ from: 'idea', to: 'spec' },
	{ from: 'spec', to: 'failure' },
	{ from: 'failure', to: 'research' },
	{ from: 'research', to: 'arch' },
	{ from: 'arch', to: 'eng' },
	{ from: 'eng', to: 'eval' },
	{ from: 'eval', to: 'deploy' },
	{ from: 'deploy', to: 'failure', label: 'new failures / regressions (loss = information)', feedback: true },
]
