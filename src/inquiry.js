import { channels as contact, services, localized } from './studio/content'
const serviceKeys = ['business-software','web-mobile','mobile','ai-automation','automation','design','mvp-development','research']
const serviceOptions = lang => services.map((service,index)=>({id:serviceKeys[index],title:localized(service.title,lang)}))

const text = {
  en: {
    label: 'Project inquiry', title: 'Discuss your project.',
    introduction: 'Tell us what you want to build or improve, who it is for, and what is getting in the way.',
    details: 'Project details', instructions: 'Prepare a brief here, then review and send it from your email app.',
    name: 'Your name', email: 'Email address', type: 'Project type', undecided: 'Help me choose',
    description: 'What would you like to build or improve?',
    optional: 'Company, budget & timing (optional)', company: 'Company or organization',
    budget: 'Estimated budget (USD)', noBudget: 'Not decided yet',
    budgets: ['Under $1,000', '$1,000–$5,000', '$5,000–$15,000', '$15,000+'],
    timeline: 'Expected timeline', timelineHint: 'For example, a pilot in September',
    prepare: 'Prepare email brief', direct: 'Contact directly', whatsapp: 'Chat on WhatsApp',
    review: 'Review your email', reviewHint: 'Edit the message below. Your email app opens a draft for you to send.',
    to: 'To', message: 'Message', open: 'Open in email app', copy: 'Copy message', back: 'Edit project details',
    copied: 'Message copied.', fallback: 'The message is selected. Use your device’s copy command.',
    mailHint: 'If an email app does not open, copy the message into an email to',
    greeting: 'Hello Naqsh team,', from: 'Name', reply: 'Reply email',
    subject: 'Project inquiry', signoff: 'Thank you,', required: 'Please complete this field.',
    invalidEmail: 'Enter an email address such as name@example.com.', emptyDraft: 'Add a message before opening your email app.',
  },
  fa: {
    label: 'درخواست پروژه', title: 'دربارهٔ پروژه‌تان بگویید.',
    introduction: 'چه چیزی می‌خواهید بسازید یا بهبود دهید؟ بگویید چه کسانی از آن استفاده می‌کنند و اکنون با چه مشکلی روبه‌رو اند.',
    details: 'مشخصات پروژه', instructions: 'شرح کوتاه پروژه را اینجا بنویسید. سپس متن را مرور کنید و از برنامهٔ ایمیل خود بفرستید.',
    name: 'نام شما', email: 'آدرس ایمیل', type: 'نوع پروژه', undecided: 'در انتخاب نوع پروژه کمک می‌خواهم',
    description: 'چه چیزی می‌خواهید بسازید یا بهبود دهید؟',
    optional: 'نام اداره، بودجه و زمان مورد نظر (اختیاری)', company: 'شرکت یا اداره',
    budget: 'بودجهٔ تخمینی (دالر امریکایی)', noBudget: 'هنوز مشخص نیست',
    budgets: ['کمتر از ۱٬۰۰۰ دالر', '۱٬۰۰۰ تا ۵٬۰۰۰ دالر', '۵٬۰۰۰ تا ۱۵٬۰۰۰ دالر', '۱۵٬۰۰۰ دالر یا بیشتر'],
    timeline: 'زمان مورد نظر', timelineHint: 'برای نمونه، آزمایش نسخهٔ نخست در ماه آینده',
    prepare: 'آماده‌کردن ایمیل', direct: 'راه‌های تماس', whatsapp: 'گفت‌وگو در واتس‌اپ',
    review: 'پیش‌نویس ایمیل را مرور کنید', reviewHint: 'می‌توانید متن زیر را ویرایش کنید. برای فرستادن آن، پیش‌نویس را در برنامهٔ ایمیل خود باز کنید.',
    to: 'به', message: 'متن پیام', open: 'باز کردن در برنامهٔ ایمیل', copy: 'کاپی متن پیام', back: 'ویرایش مشخصات پروژه',
    copied: 'متن پیام کاپی شد.', fallback: 'متن انتخاب شده است. اکنون می‌توانید آن را کاپی کنید.',
    mailHint: 'اگر برنامهٔ ایمیل باز نشد، متن را کاپی کنید و به این آدرس ایمیل بفرستید',
    greeting: 'سلام تیم نقش،', from: 'نام', reply: 'ایمیل برای پاسخ',
    subject: 'درخواست پروژه', signoff: 'با سپاس،', required: 'لطفاً این بخش را خانه‌پری کنید.',
    invalidEmail: 'یک آدرس ایمیل درست مانند name@example.com بنویسید.', emptyDraft: 'پیش از باز کردن برنامهٔ ایمیل، متن پیام را بنویسید.',
  },
  ps: {
    label: 'د پروژې غوښتنه', title: 'د خپلې پروژې په اړه راته ووایئ.',
    introduction: 'څه جوړول یا ښه کول غواړئ؟ راته ووایئ چې د چا لپاره دي او اوس له کومې ستونزې سره مخ یاست.',
    details: 'د پروژې مالومات', instructions: 'دلته لنډیز چمتو کړئ، بیا یې وګورئ او له خپل برېښنالیک اپ څخه یې ولېږئ.',
    name: 'ستاسو نوم', email: 'د برېښنالیک پته', type: 'د پروژې ډول', undecided: 'په ټاکنه کې مرسته غواړم',
    description: 'څه جوړول یا ښه کول غواړئ؟',
    optional: 'اداره، بودجه او مهالوېش (اختیاري)', company: 'شرکت یا اداره',
    budget: 'اټکلي بودجه (امریکايي ډالر)', noBudget: 'لا نه ده ټاکل شوې',
    budgets: ['له ۱٬۰۰۰ ډالرو کمه', '۱٬۰۰۰–۵٬۰۰۰ ډالر', '۵٬۰۰۰–۱۵٬۰۰۰ ډالر', '۱۵٬۰۰۰ ډالر یا ډېر'],
    timeline: 'اټکلی مهالوېش', timelineHint: 'لکه: راتلونکې میاشت د لومړۍ بڼې ازموینه',
    prepare: 'د برېښنالیک مسوده چمتو کړئ', direct: 'مستقیمه اړیکه', whatsapp: 'په واټس‌اپ خبرې وکړئ',
    review: 'خپل برېښنالیک وګورئ', reviewHint: 'لاندې پیغام سمولی شئ. د لېږلو لپاره یې په خپل برېښنالیک اپ کې پرانیزئ.',
    to: 'ته', message: 'پیغام', open: 'په برېښنالیک اپ کې پرانیستل', copy: 'پیغام کاپي کړئ', back: 'د پروژې مالومات سم کړئ',
    copied: 'پیغام کاپي شو.', fallback: 'پیغام وټاکل شو. د خپلې وسیلې د کاپي کولو امر وکاروئ.',
    mailHint: 'که د برېښنالیک اپ پرانیستل نه شو، پیغام کاپي کړئ او د برېښنالیک دې پتې ته یې ولېږئ',
    greeting: 'د نقش ټیم ته سلامونه،', from: 'نوم', reply: 'د ځواب لپاره برېښنالیک',
    subject: 'د پروژې غوښتنه', signoff: 'په مننه،', required: 'مهرباني وکړئ دا ځای ډک کړئ.',
    invalidEmail: 'د name@example.com په شان د برېښنالیک یوه سمه پته ولیکئ.', emptyDraft: 'د برېښنالیک اپ تر پرانیستلو مخکې پیغام ولیکئ.',
  },
}

const budgetValues = ['under-1k', '1k-5k', '5k-15k', '15k-plus']

function field(label, name, input) {
  return `<div class="iq-field"><label for="iq-${name}">${label}</label>${input}</div>`
}

function contactLinks(t) {
  return `<div class="iq-direct">
    <h2>${t.direct}</h2>
    <a class="iq-address" href="mailto:${contact.email}"><bdi>${contact.email}</bdi></a>
    <div class="iq-channels"><a href="${contact.whatsapp}">${t.whatsapp}</a>
      <a href="${contact.instagram}" lang="en" dir="ltr">Instagram</a><a href="${contact.facebook}" lang="en" dir="ltr">Facebook</a></div>
  </div>`
}

export function inquirySheet(lang = 'en') {
  const t = text[lang]
  const services = serviceOptions(lang).map(({ id, title }) => `<option value="${id}">${title}</option>`).join('')
  const budgets = budgetValues.map((id, i) => `<option value="${id}">${t.budgets[i]}</option>`).join('')
  return `<article class="inquiry" data-iq-language="${lang}">
    <div class="iq-panel" hidden>
      <form class="iq-form" aria-labelledby="iq-details" action="mailto:${contact.email}" method="post" enctype="text/plain">
        <h2 id="iq-details" tabindex="-1">${t.details}</h2><p class="iq-instructions">${t.instructions}</p>
        <div class="iq-pair">
          ${field(t.name, 'name', '<input id="iq-name" name="name" autocomplete="name" dir="auto" maxlength="150" required>')}
          ${field(t.email, 'email', '<input id="iq-email" name="email" autocomplete="email" dir="ltr" type="email" maxlength="254" required>')}
        </div>
        ${field(t.type, 'type', `<select id="iq-type" name="type"><option value="">${t.undecided}</option>${services}</select>`)}
        ${field(t.description, 'description', '<textarea id="iq-description" name="description" rows="4" dir="auto" required></textarea>')}
        <details class="iq-options"><summary>${t.optional}</summary><div class="iq-options-body">
          ${field(t.company, 'company', '<input id="iq-company" name="company" autocomplete="organization" maxlength="200" dir="auto">')}
          <div class="iq-pair">
            ${field(t.budget, 'budget', `<select id="iq-budget" name="budget"><option value="">${t.noBudget}</option>${budgets}</select>`)}
            ${field(t.timeline, 'timeline', `<input id="iq-timeline" name="timeline" maxlength="160" dir="auto" placeholder="${t.timelineHint}">`)}
          </div>
        </div></details>
        <button class="iq-primary" type="submit">${t.prepare}</button>
      </form>
      <section class="iq-review" aria-labelledby="iq-review-title" hidden>
        <h2 id="iq-review-title" tabindex="-1">${t.review}</h2><p class="iq-instructions">${t.reviewHint}</p>
        <p class="iq-recipient">${t.to} <bdi>${contact.email}</bdi></p>
        ${field(t.message, 'message', '<textarea id="iq-message" rows="10" dir="auto" required></textarea>')}
        <div class="iq-actions"><a class="iq-primary iq-open" href="mailto:${contact.email}">${t.open}</a>
          <button type="button" class="iq-secondary iq-copy">${t.copy}</button></div>
        <p class="iq-status" role="status"></p>
        <p class="iq-mail-hint">${t.mailHint} <a href="mailto:${contact.email}"><bdi>${contact.email}</bdi></a>.</p>
        <button type="button" class="iq-edit">${t.back}</button>
      </section>
    </div>${contactLinks(t)}
  </article>`
}

export function bindInquiry(root) {
  const sheet = root.querySelector('.inquiry')
  if (!sheet) return
  const t = text[sheet.dataset.iqLanguage]
  const form = sheet.querySelector('.iq-form')
  const panel = sheet.querySelector('.iq-panel')
  const review = sheet.querySelector('.iq-review')
  const message = sheet.querySelector('#iq-message')
  const mail = sheet.querySelector('.iq-open')
  const feedback = sheet.querySelector('.iq-status')
  const type = form.elements.namedItem('type')
  const budget = form.elements.namedItem('budget')
  const service = new URLSearchParams(location.search).get('service')
  if (Array.from(type.options).some(option => option.value === service)) type.value = service
  let subject = t.subject
  let lastPrepared = ''

  function updateMail() {
    const body = message.value.replace(/\r?\n/g, '\r\n')
    mail.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  form.addEventListener('invalid', event => {
    const control = event.target
    if (control.validity.valueMissing) control.setCustomValidity(t.required)
    if (control.validity.typeMismatch) control.setCustomValidity(t.invalidEmail)
  }, true)
  form.addEventListener('input', event => event.target.setCustomValidity?.(''))
  form.addEventListener('submit', event => {
    event.preventDefault()
    const data = new FormData(form)
    const value = key => String(data.get(key) || '').trim()
    const empty = ['name', 'description'].find(key => !value(key))
    if (empty) {
      const control = form.elements.namedItem(empty)
      control.setCustomValidity(t.required)
      control.reportValidity()
      return
    }
    const lines = [
      [t.from, value('name')], [t.reply, value('email')], [t.company, value('company')],
      [t.type, type.value && type.selectedOptions[0].textContent],
      [t.budget, budget.value && budget.selectedOptions[0].textContent], [t.timeline, value('timeline')],
    ].filter(([, content]) => content).map(([label, content]) => `${label}: ${content}`)
    const draft = [t.greeting, value('description'), lines.join('\n'), t.signoff + '\n' + value('name')].join('\n\n')
    subject = `${t.subject} — ${type.value ? type.selectedOptions[0].textContent : value('company') || value('name')}`
    if (draft !== lastPrepared) message.value = draft
    lastPrepared = draft
    message.setCustomValidity('')
    updateMail()
    feedback.textContent = ''
    form.hidden = true
    review.hidden = false
    review.querySelector('h2').focus()
  })

  message.addEventListener('input', () => { message.setCustomValidity(''); feedback.textContent = ''; updateMail() })
  mail.addEventListener('click', event => {
    if (message.value.trim()) return
    event.preventDefault()
    message.setCustomValidity(t.emptyDraft)
    message.reportValidity()
  })
  sheet.querySelector('.iq-edit').addEventListener('click', () => {
    review.hidden = true
    form.hidden = false
    form.querySelector('h2').focus()
  })
  sheet.querySelector('.iq-copy').addEventListener('click', async () => {
    if (!message.value.trim()) { message.setCustomValidity(t.emptyDraft); message.reportValidity(); return }
    try {
      await navigator.clipboard.writeText(message.value)
      feedback.textContent = t.copied
    } catch {
      message.focus()
      message.select()
      feedback.textContent = t.fallback
    }
  })
  panel.hidden = false
}
