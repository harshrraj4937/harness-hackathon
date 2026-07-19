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
