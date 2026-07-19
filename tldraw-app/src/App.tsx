import { useRef } from 'react'
import { createShapeId, Editor, TLShapeId, Tldraw, toRichText } from 'tldraw'
import 'tldraw/tldraw.css'
import { drillNote, ledgerBox, loopRings } from './engineeringLoops'
import { harnessNodes } from './harnessTree'
import { adapterStrip, kkuuGate, pipelineEdges, pipelineStages } from './pipelineFlow'

const BOX_W = 240
const BOX_H = 70
const LEAF_GAP = 60
const LEVEL_GAP = 170
const SLOT = BOX_W + LEAF_GAP

const TREE_COLORS: Record<string, string> = {
	root: 'black',
	dir: 'blue',
	skill: 'violet',
	file: 'grey',
	demo: 'orange',
}

const PIPE_W = 220
const PIPE_H = 90
const PIPE_GAP = 90
const PIPE_STEP = PIPE_W + PIPE_GAP

function computeTreeLayout() {
	const childrenOf = new Map<string, string[]>()
	for (const n of harnessNodes) {
		if (n.parentId) childrenOf.set(n.parentId, [...(childrenOf.get(n.parentId) ?? []), n.id])
	}

	const leafWidth = new Map<string, number>()
	function computeWidth(id: string): number {
		const kids = childrenOf.get(id) ?? []
		const w = kids.length === 0 ? 1 : kids.reduce((sum, k) => sum + computeWidth(k), 0)
		leafWidth.set(id, w)
		return w
	}
	computeWidth('root')

	const centerX = new Map<string, number>()
	const depth = new Map<string, number>()
	function assign(id: string, slotStart: number, level: number) {
		depth.set(id, level)
		const w = leafWidth.get(id) ?? 1
		centerX.set(id, slotStart + w / 2)
		let cursor = slotStart
		for (const k of childrenOf.get(id) ?? []) {
			const kw = leafWidth.get(k) ?? 1
			assign(k, cursor, level + 1)
			cursor += kw
		}
	}
	assign('root', 0, 0)

	const totalWidth = (leafWidth.get('root') ?? 1) * SLOT
	return { centerX, depth, totalWidth }
}

function drawLowLevelTree(editor: Editor, frameId: TLShapeId, offsetX: number, offsetY: number) {
	const { centerX, depth } = computeTreeLayout()
	const shapeIds = new Map<string, TLShapeId>()

	for (const n of harnessNodes) {
		const x = offsetX + (centerX.get(n.id) ?? 0) * SLOT - BOX_W / 2
		const y = offsetY + (depth.get(n.id) ?? 0) * LEVEL_GAP
		const id = createShapeId()
		shapeIds.set(n.id, id)
		editor.createShape({
			id,
			type: 'geo',
			parentId: frameId,
			x,
			y,
			props: {
				geo: 'rectangle',
				w: BOX_W,
				h: BOX_H,
				color: TREE_COLORS[n.kind] as any,
				fill: n.kind === 'demo' || n.id === 'eng-harness' || n.id === 'state-md' ? 'solid' : 'none',
				dash: 'solid',
				richText: toRichText(n.label),
				font: 'mono',
				size: 's',
				align: 'middle',
				verticalAlign: 'middle',
			},
		})

		if (n.note) {
			editor.createShape({
				type: 'text',
				parentId: frameId,
				x,
				y: y + BOX_H + 6,
				props: {
					richText: toRichText(n.note),
					color: 'grey',
					size: 's',
					w: BOX_W,
					autoSize: false,
					font: 'draw',
				},
			})
		}
	}

	for (const n of harnessNodes) {
		if (!n.parentId) continue
		const fromId = shapeIds.get(n.parentId)!
		const toId = shapeIds.get(n.id)!
		const arrowId = createShapeId()
		editor.createShape({
			id: arrowId,
			type: 'arrow',
			parentId: frameId,
			x: 0,
			y: 0,
			props: { color: 'grey', kind: 'elbow' },
		})
		editor.createBinding({
			type: 'arrow',
			fromId: arrowId,
			toId: fromId,
			props: { terminal: 'start', normalizedAnchor: { x: 0.5, y: 1 }, isPrecise: true, isExact: false, snap: 'none' },
		})
		editor.createBinding({
			type: 'arrow',
			fromId: arrowId,
			toId: toId,
			props: { terminal: 'end', normalizedAnchor: { x: 0.5, y: 0 }, isPrecise: true, isExact: false, snap: 'none' },
		})
	}

}

function drawHighLevelPipeline(editor: Editor, frameId: TLShapeId, offsetX: number, offsetY: number) {
	const shapeIds = new Map<string, TLShapeId>()

	pipelineStages.forEach((stage, i) => {
		const x = offsetX + i * PIPE_STEP
		const y = offsetY
		const id = createShapeId()
		shapeIds.set(stage.id, id)
		const isEng = stage.id === 'eng'
		editor.createShape({
			id,
			type: 'geo',
			parentId: frameId,
			x,
			y,
			props: {
				geo: 'rectangle',
				w: PIPE_W,
				h: PIPE_H,
				color: isEng ? 'orange' : stage.id === 'idea' ? 'black' : 'blue',
				fill: isEng ? 'solid' : 'none',
				dash: 'solid',
				richText: toRichText(stage.label),
				font: 'mono',
				size: 'm',
				align: 'middle',
				verticalAlign: 'middle',
			},
		})
		editor.createShape({
			type: 'text',
			parentId: frameId,
			x,
			y: y + PIPE_H + 8,
			props: {
				richText: toRichText(stage.note),
				color: 'grey',
				size: 's',
				w: PIPE_W,
				autoSize: false,
				font: 'draw',
			},
		})
	})

	for (const edge of pipelineEdges) {
		const fromId = shapeIds.get(edge.from)!
		const toId = shapeIds.get(edge.to)!
		const arrowId = createShapeId()
		editor.createShape({
			id: arrowId,
			type: 'arrow',
			parentId: frameId,
			x: 0,
			y: 0,
			props: {
				color: edge.feedback ? 'red' : 'black',
				dash: edge.feedback ? 'dashed' : 'solid',
				kind: 'elbow',
				richText: toRichText(edge.label ?? ''),
			},
		})
		editor.createBinding({
			type: 'arrow',
			fromId: arrowId,
			toId: fromId,
			props: {
				terminal: 'start',
				normalizedAnchor: edge.feedback ? { x: 0.5, y: 1 } : { x: 1, y: 0.5 },
				isPrecise: true,
				isExact: false,
				snap: 'none',
			},
		})
		editor.createBinding({
			type: 'arrow',
			fromId: arrowId,
			toId: toId,
			props: {
				terminal: 'end',
				normalizedAnchor: edge.feedback ? { x: 0.5, y: 1 } : { x: 0, y: 0.5 },
				isPrecise: true,
				isExact: false,
				snap: 'none',
			},
		})
	}

	// cross-cutting strips: KKUU gate + provider adapter, spanning all stages
	const stripW = pipelineStages.length * PIPE_STEP - PIPE_GAP
	const strips = [
		{ y: offsetY + PIPE_H + 70, color: 'violet', data: kkuuGate },
		{ y: offsetY + PIPE_H + 175, color: 'green', data: adapterStrip },
	]
	for (const s of strips) {
		editor.createShape({
			type: 'geo',
			parentId: frameId,
			x: offsetX,
			y: s.y,
			props: {
				geo: 'rectangle',
				w: stripW,
				h: 50,
				color: s.color as any,
				fill: 'none',
				dash: 'dashed',
				richText: toRichText(s.data.label),
				font: 'mono',
				size: 's',
				align: 'middle',
				verticalAlign: 'middle',
			},
		})
		editor.createShape({
			type: 'text',
			parentId: frameId,
			x: offsetX,
			y: s.y + 54,
			props: { richText: toRichText(s.data.note), color: 'grey', size: 's', w: stripW, autoSize: false, font: 'draw' },
		})
	}

	return pipelineStages.length * PIPE_STEP
}

function drawEngineeringZoom(editor: Editor, frameId: TLShapeId, offsetX: number, offsetY: number) {
	const OUTER_W = 760
	const OUTER_H = 460
	const INSET = 70

	loopRings.forEach((ring, i) => {
		const x = offsetX + i * INSET
		const y = offsetY + i * INSET
		editor.createShape({
			type: 'geo',
			parentId: frameId,
			x,
			y,
			props: {
				geo: 'rectangle',
				w: OUTER_W - i * INSET * 2,
				h: OUTER_H - i * INSET * 2,
				color: i === 2 ? 'orange' : 'blue',
				fill: 'none',
				dash: i === 2 ? 'solid' : 'dashed',
				richText: toRichText(ring.label),
				font: 'mono',
				size: 's',
				align: 'start',
				verticalAlign: 'start',
			},
		})
		editor.createShape({
			type: 'text',
			parentId: frameId,
			x: offsetX + OUTER_W + 40,
			y: offsetY + 30 + i * 90,
			props: { richText: toRichText(`${ring.label}:\n${ring.note}`), color: 'grey', size: 's', w: 460, autoSize: false, font: 'draw' },
		})
	})

	const ledgerId = createShapeId()
	editor.createShape({
		id: ledgerId,
		type: 'geo',
		parentId: frameId,
		x: offsetX + 160,
		y: offsetY + OUTER_H + 110,
		props: {
			geo: 'rectangle',
			w: OUTER_W - 320,
			h: 90,
			color: 'red',
			fill: 'solid',
			dash: 'solid',
			richText: toRichText(ledgerBox.label),
			font: 'mono',
			size: 'm',
			align: 'middle',
			verticalAlign: 'middle',
		},
	})
	editor.createShape({
		type: 'text',
		parentId: frameId,
		x: offsetX + OUTER_W + 40,
		y: offsetY + OUTER_H + 90,
		props: { richText: toRichText(ledgerBox.note), color: 'grey', size: 's', w: 460, autoSize: false, font: 'draw' },
	})
	editor.createShape({
		type: 'text',
		parentId: frameId,
		x: offsetX,
		y: offsetY + OUTER_H + 230,
		props: { richText: toRichText(drillNote), color: 'red', size: 's', w: OUTER_W, autoSize: false, font: 'draw' },
	})

	// loops <-> ledger: loss goes down, information comes back
	const down = createShapeId()
	editor.createShape({
		id: down,
		type: 'arrow',
		parentId: frameId,
		x: 0,
		y: 0,
		props: {
			color: 'red',
			dash: 'solid',
			kind: 'elbow',
			richText: toRichText('any loop fails: append loss'),
		},
	})
	editor.createBinding({ type: 'arrow', fromId: down, toId: ledgerId, props: { terminal: 'end', normalizedAnchor: { x: 0.25, y: 0 }, isPrecise: true, isExact: false, snap: 'none' } })
	editor.updateShape({ id: down, type: 'arrow', props: { start: { x: offsetX + OUTER_W * 0.35, y: offsetY + OUTER_H } } as any })

	const up = createShapeId()
	editor.createShape({
		id: up,
		type: 'arrow',
		parentId: frameId,
		x: 0,
		y: 0,
		props: {
			color: 'green',
			dash: 'dashed',
			kind: 'elbow',
			richText: toRichText('read at session start: never repeat'),
		},
	})
	editor.createBinding({ type: 'arrow', fromId: up, toId: ledgerId, props: { terminal: 'start', normalizedAnchor: { x: 0.75, y: 0 }, isPrecise: true, isExact: false, snap: 'none' } })
	editor.updateShape({ id: up, type: 'arrow', props: { end: { x: offsetX + OUTER_W * 0.65, y: offsetY + OUTER_H } } as any })
}

function layoutAndDraw(editor: Editor) {
	const highFrameId = createShapeId()
	const lowFrameId = createShapeId()

	const HIGH_W = pipelineStages.length * PIPE_STEP + 200
	const HIGH_H = 560
	editor.createShape({
		id: highFrameId,
		type: 'frame',
		x: 0,
		y: 0,
		props: { w: HIGH_W, h: HIGH_H, name: 'HIGH-LEVEL — 7-Stage Harness Pipeline + KKUU gate + provider adapter (model-agnostic seam)', color: 'black' },
	})
	drawHighLevelPipeline(editor, highFrameId, 80, 100)

	const zoomFrameId = createShapeId()
	const ZOOM_Y = HIGH_H + 200
	const ZOOM_W = 1440
	const ZOOM_H = 900
	editor.createShape({
		id: zoomFrameId,
		type: 'frame',
		x: 0,
		y: ZOOM_Y,
		props: { w: ZOOM_W, h: ZOOM_H, name: 'ZOOM — Engineering Harness: 3 nested loops writing the state.md ledger (proof-of-work stage)', color: 'black' },
	})
	drawEngineeringZoom(editor, zoomFrameId, 80, ZOOM_Y + 80)

	const { totalWidth } = computeTreeLayout()
	const LOW_Y = ZOOM_Y + ZOOM_H + 200
	const LOW_W = Math.max(totalWidth + 200, 1200)
	const LOW_H = 800
	editor.createShape({
		id: lowFrameId,
		type: 'frame',
		x: 0,
		y: LOW_Y,
		props: { w: LOW_W, h: LOW_H, name: 'LOW-LEVEL — Repo / Skill Structure (everything in this frame exists and runs: evals 8/8 green)', color: 'black' },
	})
	drawLowLevelTree(editor, lowFrameId, 80, LOW_Y + 80)

	editor.selectAll()
	editor.zoomToSelection({ animation: { duration: 400 } })
	editor.selectNone()
}

function App() {
	const drawn = useRef(false)

	return (
		<div style={{ position: 'fixed', inset: 0 }}>
			<Tldraw
				onMount={(editor) => {
					if (drawn.current) return
					drawn.current = true
					layoutAndDraw(editor)
				}}
			/>
		</div>
	)
}

export default App
