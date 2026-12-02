const hiddenSvg = 'xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"'

const path = (d, className = '') =>
  `<path class="${className}" d="${d}" pathLength="1"/>`

const circle = (cx, cy, r, className = '') =>
  `<circle class="${className}" cx="${cx}" cy="${cy}" r="${r}" pathLength="1"/>`

// Each symbol has its own contours, join lines and small drafting details.
const symbols = {
  futsal: [
    circle(32, 31, 23.7),
    path('M30 19L40 24L39 35L29 40L21 31Z'),
    path('M30 19L29 13L35 8M40 24L47 21L48 14M39 35L46 42L53 40M29 40L28 47L36 54M21 31L15 32L10 25'),
    path('M29 13L20 13L16 18M47 21L51 28L55 29M46 42L41 48L40 53M28 47L19 45L14 48M15 32L13 39L10 41'),
    path('M24 30L30 23M25.5 32L32.5 23.5M27 34L34 25', 'draft-etch'),
  ],
  darmalton: [
    `<g transform="rotate(42 32 31)">`,
    path('M20.4 18.6A11.6 11.6 0 0 1 43.6 18.6V43.4A11.6 11.6 0 0 1 20.4 43.4Z'),
    path('M20.4 30.4H43.6M20.4 33.3H43.6'),
    path('M23.8 26.5V18.6A8.2 8.2 0 0 1 32 10.4', 'draft-fine'),
    path('M27 27L40 17M31 27L41 19.5M35.2 27L41 22.5M39 27L41 25.5', 'draft-etch'),
    '</g>',
  ],
  tickjot: [
    path('M6 52.5H58M9 51.8V43H14V51.8M20 51.8V36H25V51.8M31 51.8V27H36V51.8M42 51.8V18H47V51.8M53 51.8V8H58V51.8'),
    path('M11 47L13 44M22 42L24 39M33 35L35 32M44 26L46 23M55 16L57 13', 'draft-etch'),
  ],
  product: [
    path('M32 10L55 22L32 34L9 22Z'),
    path('M18 26.8L9 31.5L32 43.5L55 31.5L46 26.8'),
    path('M18 36.4L9 41L32 53L55 41L46 36.4'),
    path('M32 29.3L44.7 22.8M13.2 41L31.9 50.8', 'draft-etch'),
  ],
  ai: [
    path('M17.5 15.5H46.5V46.5H17.5Z'),
    path('M22 10V15M28.7 8V15M35.3 8V15M42 10V15M22 47V52M28.7 47V54M35.3 47V54M42 47V52'),
    path('M11 20H17M9 27.4H17M9 34.6H17M11 42H17M47 20H53M47 27.4H55M47 34.6H55M47 42H53'),
    path('M22.2 20.3H41.8V41.7H22.2Z', 'draft-fine'),
    circle(25.8,24.1,1,'draft-fine'),
  ],
  design: [
    path('M8 13.2H56V49H8Z'),
    path('M8 21H56'),
    circle(12.8,17,0.6), circle(16.5,17,0.6), circle(20.2,17,0.6),
    path('M12 25V44H18M52 44V38', 'draft-etch'),
  ],
  cloud: [
    path('M17 46.5C10.1 46.5 5.6 42 5.6 36.5C5.6 30 10.8 25.8 17 26.4C18.7 17.7 24.2 13.4 31.6 13.4C39.9 13.4 46.1 19.6 46.8 27.1C53 26.3 58.1 30.7 58.1 36.6C58.1 42.5 53.9 46.5 47.7 46.5Z'),
    path('M20.6 26.4C21.9 20.8 25.8 17.1 31.3 17.1', 'draft-etch'),
  ],
  data: [
    path('M6 51H58M10 50.5V40H17V50.5M23 50.5V31H30V50.5M36 50.5V21H43V50.5M49 50.5V10H56V50.5'),
    path('M12.6 46.5V42.6M25.6 42V33.6M38.6 33V23.6M51.6 22V12.6', 'draft-etch'),
  ],
}

export function symbolIcon(key) {
  const contours = symbols[key]
  if (!contours) return ''
  return `<svg ${hiddenSvg} class="draft-icon draft-icon--${key}" viewBox="0 0 64 62">${contours.join('')}</svg>`
}

export function brandMark() {
  return '<img class="draft-brand" src="./studio/wordmark.png" width="560" height="167" alt="Naqsh" decoding="async">'
}

const target = `<svg ${hiddenSvg} viewBox="-16 -16 32 32">${circle(0,0,8.3)}${path('M-15 0H15M0 -15V15')}</svg>`

const paperEdge = '<path d="M0 14L5 4L41 3L80 4L193 3L259 4L341 3L396 4L497 3L620 4L711 3L748 4L831 3L923 4L979 3L1092 4L1199 3L1313 4L1391 3L1414 6L1418 13L1417 69L1418 144L1417 302L1418 335L1417 431L1418 513L1417 621L1418 706L1417 807L1411 815L1385 817L1256 816L1058 817L948 816L818 817L656 816L548 817L366 816L217 817L85 816L21 817L5 813L2 805L3 703L2 589L3 456L2 368L3 309L2 192L3 123L2 57Z"/>'

// The coordinate border uses CSS positioning so circles and type retain their
// proportions on very tall sheets and ultrawide displays.
export function frame() {
  const columns = Array.from({ length: 12 }, (_, n) =>
    `<i style="--pos:${((n + 1) / 13 * 100).toFixed(3)}%">${String(n + 1).padStart(2, '0')}</i>`,
  )
  const rows = [...'ABCDEFGH'].map((letter, n) =>
    `<i style="--pos:${((n + 0.85) / 9 * 100).toFixed(3)}%">${letter}</i>`,
  )
  return `<div class="draft-frame" aria-hidden="true" dir="ltr">
    <svg ${hiddenSvg} class="draft-paper-edge" viewBox="0 0 1420 820" preserveAspectRatio="none">${paperEdge}</svg>
    <div class="draft-bounds">
      <svg ${hiddenSvg} class="draft-rule" width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        ${path('M0 0H100V100H0Z')}
      </svg>
      <div class="draft-axis draft-axis--x">${columns.join('')}</div>
      <div class="draft-axis draft-axis--y">${rows.join('')}</div>
      ${['nw','ne','se','sw'].map(corner => `<span class="draft-target draft-target--${corner}">${target}</span>`).join('')}
    </div>
  </div>`
}

// Triangulated, individually engraved facets form one continuous ridgeline.
// Each column connects a crest, a shoulder and a point on the valley floor.
const crest = [[0,120],[72,69],[131,88],[202,67],[280,45],[314,18],[391,50],[463,45],[533,79],[594,58],[663,86],[722,73],[805,96],[858,90],[956,126]]
const silhouette = 'M0 120L28 99L45 88L72 69L107 80L131 88L165 78L202 67L238 56L258 53L280 45L303 26L314 18L340 30L359 37L391 50L422 47L443 47L463 45L484 57L502 65L518 74L533 79L553 72L572 67L594 58L618 68L633 75L647 79L663 86L694 80L707 76L722 73L746 81L768 86L789 93L805 96L835 93L858 90L896 105L920 114L956 126'
const shoulder = [[0,126],[54,93],[105,108],[182,83],[218,98],[268,76],[376,85],[473,79],[513,110],[566,94],[646,108],[690,102],[769,109],[849,113],[956,126]]
const valley = [[0,126],[40,126],[92,126],[136,126],[212,126],[267,126],[350,126],[436,126],[469,126],[541,126],[618,126],[693,126],[770,126],[843,126],[956,126]]
const point = coords => coords.map(n => Math.round(n * 10) / 10).join(' ')
const between = (a,b,t) => [a[0] + (b[0]-a[0])*t, a[1] + (b[1]-a[1])*t]

function engraving(apex, endA, endB, count, phase) {
  const lines = []
  for (let i=1; i<=count; i++) {
    const fraction = i / (count+1)
    const toe = between(endA, endB, fraction)
    const start = between(apex, toe, 0.07 + 0.34 * (1 + Math.sin(i*13 + phase)) / 2)
    const end = between(apex, toe, 0.72 + 0.24 * Math.abs(Math.cos(i + phase)))
    const elbow = between(start,end,0.42)
    const bend = between(start,end,0.70)
    elbow[0] += Math.sin(i + phase) * 2.5
    bend[0] += Math.sin(i * 4 + phase) * 2
    lines.push(`M${point(start)}L${point(elbow)} ${point(bend)} ${point(end)}`)
  }
  return lines.join('')
}

function makeTerrain() {
  const facets = []
  const edges = []
  const etchings = []
  for (let i=0; i<crest.length-1; i++) {
    const [a,b] = [crest[i],crest[i+1]]
    const [c,d] = [shoulder[i],shoulder[i+1]]
    const [e,f] = [valley[i],valley[i+1]]
    // The higher summit sends a spur down the adjacent face.
    const rises = a[1] > b[1]
    const high = rises ? b : a
    const near = rises ? c : d
    edges.push(`M${point(a)}L${point(c)} ${point(e)}M${point(c)}L${point(d)}M${point(high)}L${point(near)}`)
    const far = rises ? d : c
    facets.push(`M${point(high)}L${point(near)} ${point(far)}Z`)
    etchings.push(engraving(high, c, d, i % 3 === 0 ? 16 : 9, i))
    if (i % 3 !== 1) etchings.push(engraving(high, rises ? a : b, near, 5 + (i % 4) * 2, i+5))
    etchings.push(engraving(c, d, f, i % 2 ? 5 : 3, i+2))
    if (i % 3 !== 2) edges.push(`M${point(c)}L${point(f)}`)
  }
  return `<g class="terrain-shade"><path d="${facets.join('')}"/></g>
    <g class="terrain-etch">${etchings.map(d => path(d)).join('')}</g>
    <g class="terrain-seams">${edges.map(d => path(d)).join('')}</g>
    <g class="terrain-crest">${path(silhouette)}${path('M0 126H956')}</g>`
}

const terrain = makeTerrain()

export function mountains() {
  return `<svg ${hiddenSvg} class="draft-mountains" viewBox="0 0 956 128" preserveAspectRatio="none">${terrain}</svg>`
}
