// All four plates share the same projection. u and v lie on the board, z is height.
function point(u, v, z = 0) {
  const x = 45 + u * 1.04 + v * 1.10
  const y = 120 - u * 0.304 + v * 0.65 - z
  return [Number(x.toFixed(2)), Number(y.toFixed(2))]
}

function projected(points, closed = false) {
  return 'M' + points.map(p => point(...p).join(' ')).join('L') + (closed ? 'Z' : '')
}

function shape(points, style, closed = false) {
  return `<path d="${projected(points, closed)}" class="${style}" pathLength="1"/>`
}

function box(u, v, width, depth, style) {
  return shape([[u, v], [u + width, v], [u + width, v + depth], [u, v + depth]], style, true)
}

const plate = [[0, 0], [240, 0], [240, 128], [0, 128]]
const configurations = [
  {
    key: 'interface', offset: 0, thickness: 7, start: [379, 98], bend: [416, 68], end: 513,
    en: ['UI / UX', 'Interface design', 'Screens & flows'],
    fa: ['رابط کاربری', 'طراحی رابط کاربری', 'صفحه‌ها و تعامل'],
  },
  {
    key: 'logic', offset: 80, thickness: 8, start: [420, 208], bend: [447, 184], end: 550,
    en: ['APP LOGIC', 'Application logic', 'Rules & requests'],
    fa: ['منطق برنامه', 'منطق برنامه', 'قواعد و درخواست‌ها'],
  },
  {
    key: 'infrastructure', offset: 160, thickness: 7, start: [427, 291], bend: [448, 269], end: 564,
    en: ['INFRASTRUCTURE', 'Infrastructure', 'Compute & hosting'],
    fa: ['زیرساخت', 'زیرساخت', 'پردازش و میزبانی'],
  },
  {
    key: 'data', offset: 229, thickness: 14, start: [417, 362], bend: [445, 338], end: 524,
    en: ['DATA', 'Data', 'Storage & queries'],
    fa: ['داده‌ها', 'داده‌ها', 'ذخیره و بازیابی'],
  },
]

function patterns() {
  return `<defs>
    <pattern id="arch-section" width="4.6" height="4.6" patternUnits="userSpaceOnUse">
      <path d="M-1 1 1 -1M0 4.6 4.6 0M3.6 5.6 5.6 3.6" class="arch-section-line"/>
    </pattern>
    <pattern id="arch-fine" width="3.2" height="3.2" patternUnits="userSpaceOnUse">
      <path d="M-1 1 1 -1M0 3.2 3.2 0M2.2 4.2 4.2 2.2" class="arch-section-line"/>
    </pattern>
    <pattern id="arch-board-grid" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="matrix(1.04 -.304 1.1 .65 45 120)">
      <path d="M0 10V0H10" fill="none" stroke="#abcae9" stroke-width=".34" opacity=".42"/>
    </pattern>
    <mask id="arch-datum-reveal" maskUnits="userSpaceOnUse" x="4" y="9" width="447" height="448">
      <circle class="arch-ring-reveal" cx="227" cy="232" r="219" fill="none" stroke="white" stroke-width="4" pathLength="1"/>
    </mask>
  </defs>`
}

function slab(thickness) {
  const edge = (a, b) => [a, b, [...b, -thickness], [...a, -thickness]]
  const front = edge(plate[3], plate[2])
  const left = edge(plate[0], plate[3])
  return shape(front, 'arch-wall arch-outline', true) + shape(left, 'arch-wall arch-outline', true)
    + shape(front, 'arch-hatch', true) + shape(left, 'arch-hatch', true)
    + shape(plate, 'arch-board arch-outline', true) + shape(plate, 'arch-grid-fill', true)
    + box(3, 3, 234, 122, 'arch-fine arch-inset')
}

function interfaceDrawing() {
  const summit = [169, 42], near = [153, 85], far = [231, 85]
  const glyphs = [12, 22, 32].map(u =>
    `<ellipse cx="${u}" cy="10" rx="2.65" ry="3.5"/>`).join('')
  let details = `<g transform="matrix(1.04 -.304 1.1 .65 45 120)" class="arch-instrument">${glyphs}</g>`
  details += shape([[4, 19], [235, 19]], 'arch-detail') + box(84, 27, 147, 58, 'arch-detail')
    + shape([[84, 27], [127, 56], near, [84, 85]], 'arch-fine-hatch', true)
    + shape([near, summit, [203, 65], [221, 51], far], 'arch-fine-hatch', true)
    + shape([[84, 27], [127, 56], near, summit, [203, 65], [221, 51], far], 'arch-detail')
    + shape([[127, 56], [150, 64], summit], 'arch-fine')
    + shape([near, [177, 65], summit], 'arch-fine')
    + shape([[177, 65], [188, 71], [203, 65]], 'arch-fine')
    + shape([[221, 51], [218, 70], far], 'arch-fine')
  for (const [v, length] of [[34, 58], [43, 46], [56, 66], [65, 54], [74, 61], [83, 36]]) {
    details += shape([[10, v], [10 + length, v]], 'arch-detail')
  }
  for (const u of [13, 85, 158]) {
    details += box(u, 93, 63, 24, 'arch-detail')
      + shape([[u + 8, 101], [u + 49, 101]], 'arch-fine')
      + shape([[u + 8, 108], [u + 33, 108]], 'arch-fine')
  }
  return details
}

function logicDrawing() {
  let details = shape([[31, 36], [16, 46], [31, 56]], 'arch-bold')
    + shape([[48, 31], [38, 60]], 'arch-bold')
    + shape([[54, 36], [70, 46], [54, 56]], 'arch-bold')
  const runs = [[14, 78, 95], [26, 87, 154], [26, 96, 124], [41, 105, 181], [41, 114, 100]]
  for (const [u, v, width] of runs) {
    details += shape([[u, v], [u + width, v]], 'arch-detail')
    if (u + width < 193) details += shape([[u + width + 5, v], [u + width + 15, v]], 'arch-fine')
  }
  details += shape([[14, 68], [8, 68], [8, 114], [15, 114]], 'arch-fine')
    + shape([[118, 45], [144, 45], [144, 58], [182, 58], [182, 73], [223, 73]], 'arch-detail')
    + shape([[123, 38], [151, 38], [151, 51], [190, 51], [190, 66], [228, 66]], 'arch-fine')
  return details
}

function serverBlock(u, v, width, depth, height) {
  const a = [u, v], b = [u + width, v], c = [u + width, v + depth], d = [u, v + depth]
  const up = xy => [...xy, height]
  const left = [a, d, up(d), up(a)], front = [d, c, up(c), up(d)]
  return shape(left, 'arch-cube arch-outline', true) + shape(front, 'arch-cube arch-outline', true)
    + shape(left, 'arch-hatch', true) + shape(front, 'arch-cube-grid', true)
    + shape([up(a), up(b), up(c), up(d)], 'arch-cube arch-outline', true)
    + shape([up(a), up(b), up(c), up(d)], 'arch-cube-grid', true)
    + shape([[u + width - 7, v + depth, height - 5], [u + width - 3, v + depth, height - 5]], 'arch-fine')
}

function infrastructureDrawing() {
  let details = shape([[9, 58], [24, 58], [24, 112], [220, 112], [220, 88]], 'arch-fine')
    + shape([[8, 64], [18, 64], [18, 118], [227, 118], [227, 88]], 'arch-fine')
  for (const u of [32, 108, 184]) {
    details += box(u - 4, 65, 46, 38, 'arch-fine') + serverBlock(u, 69, 37, 29, 32)
  }
  return details
}

function dataDrawing() {
  let details = ''
  for (const u of [15, 89, 163]) {
    details += box(u, 18, 59, 75, 'arch-detail') + box(u + 5, 24, 49, 62, 'arch-fine-hatch')
    for (let pin = 0; pin < 6; pin++) {
      details += shape([[u + 8 + pin * 8, 94], [u + 8 + pin * 8, 101]], 'arch-fine')
    }
  }
  return details + shape([[9, 103], [9, 114], [225, 114]], 'arch-fine')
    + shape([[20, 102], [20, 109], [219, 109], [219, 101]], 'arch-fine')
}

const illustrations = {
  interface: interfaceDrawing,
  logic: logicDrawing,
  infrastructure: infrastructureDrawing,
  data: dataDrawing,
}

function datum() {
  const ticks = [[227, 12], [227, 451], [8, 232], [446, 232], [45, 201], [185, 436]]
  const registration = ticks.map(([x, y]) =>
    `<path class="arch-datum-tick" d="M${x - 8} ${y}h16M${x} ${y - 8}v16" pathLength="1"/>`).join('')
  const posts = plate.map(corner => {
    const [x, y] = point(...corner)
    return `<path d="M${x} ${y}v245"/>`
  }).join('')
  return `<g class="arch-datum" aria-hidden="true">
    <circle class="arch-datum-ring" cx="227" cy="232" r="219" mask="url(#arch-datum-reveal)"/>
    <path d="M227 4V461M2 232H457" class="arch-axes"/>
    <g class="arch-projection">${posts}<path d="M8 392 456 262M13 185 191 130"/></g>
    ${registration}
  </g>`
}

function renderLayer(layer, index) {
  const rise = (1.5 - index) * 15
  return `<g transform="translate(0 ${layer.offset})" aria-hidden="true">
    <g class="arch-layer arch-part" data-arch-part="${layer.key}" style="--arch-rise:${rise}px;--arch-delay:${0.37 + index * 0.09}s">
      ${slab(layer.thickness)}
      <g class="arch-etch">${illustrations[layer.key]()}</g>
      ${index === 1 ? '<path class="arch-signal" d="' + projected([[26, 87], [180, 87]]) + '"/>' : ''}
    </g>
  </g>`
}

function renderLabel(layer, index, lang) {
  const [text, , detail] = layer[lang]
  const [x, y] = layer.bend
  const [anchorX, anchorY] = layer.start
  const center = (x + layer.end) / 2
  const textProps = lang === 'fa' ? 'direction="rtl" lang="fa-AF"' : ''
  const connector = `<path class="arch-leader" d="M${anchorX} ${anchorY}L${x} ${y}H${layer.end}" pathLength="1"/>
    <circle class="arch-terminal" cx="${anchorX}" cy="${anchorY}" r="1.7"/>`
  return `<g class="arch-annotation arch-part" data-arch-part="${layer.key}"
    style="--arch-delay:${0.74 + index * 0.085}s" role="button" tabindex="0" aria-pressed="false" aria-label="${text} — ${detail}">
    <rect x="${x - 4}" y="${y - 27}" width="${layer.end - x + 8}" height="48" fill="transparent"/>
    ${connector}
    <text class="arch-label" x="${center}" y="${y - 6}" text-anchor="middle" ${textProps}>${text}</text>
    <text class="arch-description" x="${center}" y="${y + 13}" text-anchor="middle" ${textProps}>${detail}</text>
  </g><g class="arch-mobile-annotation arch-part" data-arch-part="${layer.key}" aria-hidden="true">
    ${connector}
    <text class="arch-mobile-mark" x="${center}" y="${y - 7}" text-anchor="middle">0${index + 1}</text>
  </g>`
}

export function architecture(lang = 'en') {
  const language = lang === 'fa' ? 'fa' : 'en'
  const title = language === 'fa' ? 'معماری یک محصول دیجیتال' : 'Digital product architecture'
  const layers = configurations.map(renderLayer).reverse().join('')
  const labels = configurations.map((config, i) => renderLabel(config, i, language)).join('')
  const controls = configurations.map((config, i) => {
    const [, name, detail] = config[language]
    return `<button type="button" class="arch-key arch-part" data-arch-part="${config.key}" aria-pressed="false" aria-label="0${i + 1} ${name} — ${detail}">
      <span class="arch-key-id" aria-hidden="true">0${i + 1}</span>
      <span class="arch-key-copy"><span>${name}</span><span class="arch-key-detail">${detail}</span></span>
    </button>`
  }).join('')
  return `<figure class="arch-figure" dir="ltr">
    <svg class="arch-svg" viewBox="0 0 574 464" role="group" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
      ${patterns()}${datum()}${layers}${labels}
    </svg><div class="arch-keys" dir="${language === 'fa' ? 'rtl' : 'ltr'}">${controls}</div>
  </figure>`
}

export function bindArchitecture(root) {
  const figure = root.querySelector('.arch-figure')
  if (!figure) return
  const parts = Array.from(figure.querySelectorAll('[data-arch-part]'))
  let hovered = null
  let focused = null
  let pinned = null
  const partAt = target => target.closest?.('[data-arch-part]')?.dataset.archPart || null

  function paint() {
    const active = hovered || focused || pinned
    figure.classList.toggle('has-selection', Boolean(active))
    for (const part of parts) {
      part.classList.toggle('is-active', part.dataset.archPart === active)
      if (part.hasAttribute('aria-pressed')) {
        part.setAttribute('aria-pressed', String(part.dataset.archPart === pinned))
      }
    }
  }

  figure.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return
    const next = partAt(event.target)
    if (next !== hovered) { hovered = next; paint() }
  })
  figure.addEventListener('pointerleave', () => { hovered = null; paint() })
  figure.addEventListener('focusin', event => {
    focused = event.target.matches(':focus-visible') ? partAt(event.target) : null
    if (focused) hovered = null
    paint()
  })
  figure.addEventListener('focusout', () => { focused = null; paint() })
  function select(key) {
    pinned = pinned === key ? null : key
    paint()
  }
  figure.addEventListener('click', event => { select(partAt(event.target)) })
  figure.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      pinned = null
      paint()
    } else if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.arch-annotation')) {
      event.preventDefault()
      select(partAt(event.target))
    }
  })
  // Repeated motion is a pure CSS enhancement. Browsers without observers show the static bus.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      figure.classList.toggle('arch-visible', entry.isIntersecting)
    })
    observer.observe(figure)
    return () => observer.disconnect()
  }
}
