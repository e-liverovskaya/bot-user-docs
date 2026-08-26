interface Point {
  x: number
  y: number
}

type ClipFrames = [from: string, to: string]

const TRANSITION_DURATION = 400
const TRANSITION_EASING = 'ease-in-out'
const DIAMOND_OVERSHOOT = 1.1

let isAnimating = false

export async function animateThemeChange(applyTheme: () => void | Promise<void>) {
  if (!document.startViewTransition) {
    await applyTheme()
    return
  }

  if (isAnimating) return
  isAnimating = true

  try {
    setDiamondClip({ x: window.innerWidth, y: 0 })
    const transition = document.startViewTransition(applyTheme)
    await transition.finished.catch(() => void 0)
  } finally {
    isAnimating = false
  }
}

function setDiamondClip(origin: Point) {
  const [from, to] = diamondFrames(origin)
  const { style } = document.documentElement

  style.setProperty('--vt-clip-from', from)
  style.setProperty('--vt-clip-to', to)
  style.setProperty('--vt-duration', `${TRANSITION_DURATION}ms`)
  style.setProperty('--vt-easing', TRANSITION_EASING)
}

function diamondRadius({ x, y }: Point): number {
  const corners: Point[] = [
    { x: 0, y: 0 },
    { x: window.innerWidth, y: 0 },
    { x: 0, y: window.innerHeight },
    { x: window.innerWidth, y: window.innerHeight },
  ]

  return Math.max(...corners.map((corner) => Math.abs(corner.x - x) + Math.abs(corner.y - y)))
}

function diamondFrames(origin: Point): ClipFrames {
  const { x, y } = origin
  const radius = diamondRadius(origin) * DIAMOND_OVERSHOOT

  return [
    `polygon(${x}px ${y}px, ${x}px ${y}px, ${x}px ${y}px, ${x}px ${y}px)`,
    `polygon(${x}px ${y - radius}px, ${x + radius}px ${y}px, ${x}px ${y + radius}px, ${x - radius}px ${y}px)`,
  ]
}
