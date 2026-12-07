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
    key: 'interface', offset: 0, joined: 78, thickness: 8, start: [379, 98], bend: [416, 71], end: 531,
    en: ['Interface', 'Interface', 'Screens & flows'],
    fa: ['رابط کاربری', 'طراحی رابط کاربری', 'صفحه‌ها و تعامل'],
    ps: ['کارن‌مخ', 'د کارن‌مخ ډیزاین', 'پاڼې او تعامل'],
  },
  {
    key: 'logic', offset: 80, joined: 94, thickness: 8, start: [420, 208], bend: [442, 184], end: 558,
    en: ['Logic', 'Application logic', 'Rules & requests'],
    fa: ['منطق برنامه', 'منطق برنامه', 'قواعد و درخواست‌ها'],
    ps: ['د پروګرام منطق', 'د پروګرام منطق', 'قواعد او غوښتنې'],
  },
  {
    key: 'infrastructure', offset: 160, joined: 133, thickness: 8, start: [427, 291], bend: [446, 269], end: 565,
    en: ['Infrastructure', 'Infrastructure', 'Compute & hosting'],
    fa: ['زیرساخت', 'زیرساخت', 'پردازش و میزبانی'],
    ps: ['زېربنا', 'زېربنا', 'پروسس او کوربه‌توب'],
  },
  {
    key: 'data', offset: 229, joined: 148, thickness: 13, start: [417, 362], bend: [445, 349], end: 557,
    en: ['Data', 'Data', 'Storage & queries'],
    fa: ['داده‌ها', 'داده‌ها', 'ذخیره و بازیابی'],
    ps: ['ډاټا', 'ډاټا', 'ساتنه او موندنه'],
  },
]

function patterns() {
  return `<defs>
    <linearGradient id="arch-top" x1="0" y1="1" x2="1" y2="0" gradientUnits="objectBoundingBox">
      <stop class="arch-slate" offset="0"/><stop class="arch-steel" offset="1"/>
    </linearGradient>
    <linearGradient id="arch-face" x1="0" y1="1" x2="1" y2=".1" gradientUnits="objectBoundingBox">
      <stop class="arch-shadow" offset="0"/><stop class="arch-slate" offset="1"/>
    </linearGradient>
    <pattern id="arch-section" width="6" height="6" patternUnits="userSpaceOnUse">
      <path d="M0 6 6 0" class="arch-section-line"/>
    </pattern>
  </defs>`
}

function slab(thickness) {
  const edge = (a, b) => [a, b, [...b, -thickness], [...a, -thickness]]
  const front = edge(plate[3], plate[2])
  const left = edge(plate[0], plate[3])
  return shape(front, 'arch-front arch-outline', true) + shape(left, 'arch-wall arch-outline', true)
    + shape(left, 'arch-hatch', true) + shape(plate, 'arch-board arch-outline', true)
}

function interfaceDrawing() {
  const peak = [166, 38], valley = [141, 82], far = [225, 82]
  const glyphs = [12, 22, 32].map(u =>
    `<ellipse cx="${u}" cy="10" rx="2.65" ry="3.5"/>`).join('')
  let details = `<g transform="matrix(1.04 -.304 1.1 .65 45 120)" class="arch-instrument">${glyphs}</g>`
  details += shape([[0, 19], [240, 19]], 'arch-fine') + box(87, 26, 138, 56, 'arch-window')
    + shape([[87, 69], [121, 46], valley, [87, 82]], 'arch-facet-light', true)
    + shape([[121, 46], [142, 61], peak, valley], 'arch-facet-mid', true)
    + shape([valley, peak, [196, 60], [207, 52], far], 'arch-facet-light', true)
    + shape([peak, [179, 66], valley], 'arch-facet-dark', true)
  for (const [v, length] of [[37, 52], [50, 62], [59, 47], [68, 54]]) {
    details += shape([[11, v], [11 + length, v]], 'arch-detail')
  }
  for (const u of [13, 85, 158]) {
    details += box(u, 93, 62, 22, 'arch-window') + shape([[u + 9, 104], [u + 43, 104]], 'arch-detail')
  }
  return details
}

function logicDrawing() {
  let details = shape([[31, 36], [16, 46], [31, 56]], 'arch-bold')
    + shape([[48, 31], [38, 60]], 'arch-bold')
    + shape([[54, 36], [70, 46], [54, 56]], 'arch-bold')
  const runs = [[16, 78, 95], [26, 90, 154], [26, 102, 113], [39, 114, 77]]
  for (const [u, v, width] of runs) {
    details += shape([[u, v], [u + width, v]], 'arch-detail')
  }
  details += shape([[118, 45], [145, 45], [145, 61], [187, 61], [187, 75], [219, 75]], 'arch-fine')
  return details
}

function serverBlock(u, v, width, depth, height) {
  const a = [u, v], b = [u + width, v], c = [u + width, v + depth], d = [u, v + depth]
  const up = xy => [...xy, height]
  const left = [a, d, up(d), up(a)], front = [d, c, up(c), up(d)]
  return shape(left, 'arch-wall arch-outline', true) + shape(front, 'arch-front arch-outline', true)
    + shape([up(a), up(b), up(c), up(d)], 'arch-cube-top arch-outline', true)
    + shape([[u + width - 7, v + depth, height - 5], [u + width - 3, v + depth, height - 5]], 'arch-fine')
}

function infrastructureDrawing() {
  let details = shape([[9, 58], [24, 58], [24, 112], [220, 112], [220, 88]], 'arch-fine')
  for (const u of [32, 108, 184]) {
    details += serverBlock(u, 69, 37, 29, 29)
  }
  return details
}

function dataDrawing() {
  let details = ''
  for (const u of [24, 98, 172]) {
    details += box(u, 26, 47, 65, 'arch-memory')
    for (let pin = 0; pin < 4; pin++) {
      details += shape([[u + 8 + pin * 10, 92], [u + 8 + pin * 10, 99]], 'arch-fine')
    }
  }
  return details + shape([[9, 103], [9, 113], [221, 113]], 'arch-fine')
}

const illustrations = {
  interface: interfaceDrawing,
  logic: logicDrawing,
  infrastructure: infrastructureDrawing,
  data: dataDrawing,
}

function datum() {
  return `<g class="arch-datum" aria-hidden="true">
    <path class="arch-orbit" pathLength="1" d="M12 193A219 219 0 0 1 202 17M399 367A219 219 0 0 1 149 438"/>
    <path class="arch-projection" d="M45 122v229M435 136v229M186 204v229"/>
    <path class="arch-datum-tick" d="M31 349h18m-9-9v18M278 50h18m-9-9v18"/>
  </g>`
}

function renderLayer(layer, index) {
  return `<g class="arch-position" data-arch-plane="${layer.key}" transform="translate(0 ${layer.offset})">
    <g class="arch-depth" style="--depth:${(3 - index) / 3}">
      <g class="arch-layer arch-part" data-arch-part="${layer.key}" aria-hidden="true" style="--rise:${(1.5 - index) * 14}px;--arch-delay:${.095 + index * .07}s">
        ${slab(layer.thickness)}
        <g class="arch-etch">${illustrations[layer.key]()}</g>
        ${index === 1 ? '<path class="arch-signal" d="' + projected([[26, 90], [180, 90]]) + '"/>' : ''}
      </g>
    </g>
  </g>`
}

function leaderPath(layer, displacement = 0) {
  return `M${layer.start[0]} ${layer.start[1] + displacement}L${layer.bend.join(' ')}H${layer.end}`
}

function renderLabel(layer, index, lang) {
  const [name, , note] = layer[lang]
  const [x, y] = layer.bend
  const textX = lang !== 'en' ? layer.end - 2 : x + 2
  const props = lang !== 'en' ? `direction="rtl" lang="${lang}-AF"` : ''
  const connector = `<path class="arch-leader" d="${leaderPath(layer)}" pathLength="1"/>
    <circle class="arch-terminal" cx="${layer.start[0]}" cy="${layer.start[1]}" r="2.1"/>`
  return `<g class="arch-annotation arch-part" data-arch-part="${layer.key}" style="--arch-delay:${.46 + index * .07}s"
     role="button" tabindex="0" aria-pressed="false" aria-label="${name} ${note}">
    <rect x="${x - 3}" y="${y - 27}" width="${layer.end - x + 6}" height="48" fill="transparent"/>
    ${connector}
    <text class="arch-label" x="${textX}" y="${y - 6}" ${props}>${name}</text>
    <text class="arch-description" x="${textX}" y="${y + 14}" ${props}>${note}</text>
  </g>
  <g class="arch-mobile-annotation arch-part" data-arch-part="${layer.key}" aria-hidden="true">
    ${connector}<text class="arch-mobile-mark" x="${x + 5}" y="${y - 7}">0${index + 1}</text>
  </g>`
}

const messages = {
  ps: { title: 'د محصول جوړښت', assemble: 'پوړونه سره یوځای کړئ', explode: 'پوړونه جلا کړئ' },
  en: { title: 'Product architecture', assemble: 'Assemble layers', explode: 'Explode layers' },
  fa: { title: 'معماری محصول', assemble: 'یک‌جا کردن لایه‌ها', explode: 'باز کردن لایه‌ها' },
}

export function architecture(lang = 'en') {
  const language = Object.hasOwn(messages,lang) ? lang : 'en'
  const t = messages[language]
  const layers = configurations.map(renderLayer).reverse().join('')
  const labels = configurations.map((config, i) => renderLabel(config, i, language)).join('')
  const controls = configurations.map((config, i) => {
    const [, name, detail] = config[language]
    return `<button type="button" class="arch-key arch-part" data-arch-part="${config.key}" aria-pressed="false">
      <span class="arch-key-id">0${i + 1}</span>
      <span class="arch-key-copy"><span>${name}</span> <span class="arch-key-detail">${detail}</span></span>
    </button>`
  }).join('')
  return `<figure class="arch-figure" data-arch-language="${language}" dir="${language === 'en' ? 'ltr' : 'rtl'}">
    <svg class="arch-svg" viewBox="0 2 574 446" dir="ltr" role="group" aria-label="${t.title}" xmlns="http://www.w3.org/2000/svg">
      ${patterns()}${datum()}${layers}${labels}
    </svg><div class="arch-keys">${controls}</div>
    <figcaption class="arch-caption"><span>${t.title}</span>
      <button class="arch-mode" type="button" hidden><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m2 7 8-4 8 4-8 4ZM2 11l8 4 8-4M2 15l8 4 8-4"/></svg><span>${t.assemble}</span></button>
    </figcaption>
  </figure>`
}

export function bindArchitecture(root) {
  const figure = root.querySelector('.arch-figure')
  if (!figure) return
  const t = messages[figure.dataset.archLanguage]
  const controller = new AbortController()
  const on = (node, event, handler) => node.addEventListener(event, handler, { signal: controller.signal })
  const parts = Array.from(figure.querySelectorAll('[data-arch-part]'))
  const toggle = figure.querySelector('.arch-mode')
  const svg = figure.querySelector('.arch-svg')
  const planes = configurations.map(config => ({
    config,
    surface: figure.querySelector(`[data-arch-plane="${config.key}"]`),
    leaders: figure.querySelectorAll(`[data-arch-part="${config.key}"] .arch-leader`),
    ends: figure.querySelectorAll(`[data-arch-part="${config.key}"] .arch-terminal`),
  }))
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let hovered = null
  let focused = null
  let pinned = 'interface'
  let inView = false
  let progress = 0
  let assembled = false
  let assemblyFrame = 0
  let pointerFrame = 0
  const partAt = target => target.closest?.('[data-arch-part]')?.dataset.archPart || null

  function paint() {
    const active = hovered || focused || pinned
    figure.classList.toggle('has-selection', Boolean(active))
    for (const part of parts) {
      part.classList.toggle('is-active', part.dataset.archPart === active)
      if (part.hasAttribute('aria-pressed')) part.setAttribute('aria-pressed', String(part.dataset.archPart === pinned))
    }
  }

  function position(fraction) {
    progress = fraction
    for (const { config, surface, leaders, ends } of planes) {
      const change = Math.round((config.joined - config.offset) * fraction * 10) / 10
      surface.setAttribute('transform', `translate(0 ${config.offset + change})`)
      for (const line of leaders) line.setAttribute('d', leaderPath(config, change))
      for (const dot of ends) dot.setAttribute('cy', String(config.start[1] + change))
    }
  }

  function clearDepth() {
    cancelAnimationFrame(pointerFrame)
    svg.style.removeProperty('--pointer-x')
    svg.style.removeProperty('--pointer-y')
  }

  function syncMotion() {
    const moving = inView && !document.hidden && !reduced.matches
    figure.classList.toggle('arch-visible', moving)
    if (!moving) {
      cancelAnimationFrame(assemblyFrame)
      clearDepth()
      position(assembled ? 1 : 0)
    }
  }

  toggle.hidden = false
  on(toggle, 'click', () => {
    assembled = !assembled
    figure.classList.toggle('is-assembled', assembled)
    toggle.querySelector('span').textContent = assembled ? t.explode : t.assemble
    cancelAnimationFrame(assemblyFrame)
    const goal = assembled ? 1 : 0
    if (reduced.matches || document.hidden || !inView) { position(goal); return }
    const start = progress
    const began = performance.now()
    const duration = Math.max(110, 420 * Math.abs(goal - start))
    function step(time) {
      const elapsed = Math.min(1, (time - began) / duration)
      const eased = elapsed * elapsed * (3 - 2 * elapsed)
      position(start + (goal - start) * eased)
      if (elapsed < 1) assemblyFrame = requestAnimationFrame(step)
    }
    assemblyFrame = requestAnimationFrame(step)
  })

  on(svg, 'pointermove', event => {
    if (!inView || reduced.matches || document.hidden || event.pointerType !== 'mouse') return
    cancelAnimationFrame(pointerFrame)
    pointerFrame = requestAnimationFrame(() => {
      const rect = svg.getBoundingClientRect()
      svg.style.setProperty('--pointer-x', `${(event.clientX - rect.left - rect.width / 2) / rect.width * 4}px`)
      svg.style.setProperty('--pointer-y', `${(event.clientY - rect.top - rect.height / 2) / rect.height * 4}px`)
    })
  })
  on(svg, 'pointerleave', clearDepth)
  on(figure, 'pointerover', event => {
    if (event.pointerType === 'touch') return
    const next = partAt(event.target)
    if (next !== hovered) { hovered = next; paint() }
  })
  on(figure, 'pointerleave', () => { hovered = null; paint() })
  on(figure, 'focusin', event => {
    focused = event.target.matches(':focus-visible') ? partAt(event.target) : null
    if (focused) hovered = null
    paint()
  })
  on(figure, 'focusout', () => { focused = null; paint() })
  function select(key) {
    if (!key) return
    pinned = pinned === key ? null : key
    paint()
  }
  on(figure, 'click', event => select(partAt(event.target)))
  on(figure, 'keydown', event => {
    if (event.key === 'Escape') { pinned = null; paint() }
    else if ((event.key === 'Enter' || event.key === ' ') && event.target.matches('.arch-annotation')) {
      event.preventDefault()
      select(partAt(event.target))
    }
  })
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting
    syncMotion()
  }) : null
  observer?.observe(figure)
  on(document, 'visibilitychange', syncMotion)
  on(reduced, 'change', syncMotion)
  paint()
  return () => {
    controller.abort()
    observer?.disconnect()
    cancelAnimationFrame(pointerFrame)
    cancelAnimationFrame(assemblyFrame)
  }
}
