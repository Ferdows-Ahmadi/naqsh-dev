const aiLink='https://ai.naqsh.dev/'
const outbound='<svg class="diag-arrow" aria-hidden="true" viewBox="0 0 20 20"><path d="M4 16 15 5M5 5h10v10"/></svg>'

export const editorial={
 en:{
  navAI:'AI Studio', language:'Language', theme:'Change colour theme',
  role:'Independent technology studio · Kabul',
  headlines:['We build our own products.','We build yours, too.'],
  intro:'Naqsh builds software for organizations and founders, then applies the same engineering discipline to products of our own.',
  built:'Products from the studio', status:['Public booking website','Public storefront','Public product & guides'],
  brief:'Where we work best', lab:'Naqsh AI Studio', labKicker:'01 / Research & development',
  labDesc:'Our dedicated AI division builds and tests its own tools. AI engineering for clients is available now; the studio’s own AI products are still in development.',
  labCta:'Meet Naqsh AI Studio', visit:'Visit AI Studio', service:'Explore AI engineering services',
  labHeading:'Our home for applied AI.', labStatus:'Products in development',
  labIntro:'Naqsh AI Studio is our dedicated AI division. We prototype tools, measure how well they work, and decide what is useful enough to release.',
  labIndex:[['Available now','AI engineering services','Work with us on a scoped prototype, a business workflow, or a practical evaluation.'],['In development','Naqsh AI products','Our own AI tools are not offered here as publicly available products. Follow the division for its current status.']],
  projectsNav:'All work & products',
 },
 fa:{
  navAI:'استودیوی هوش مصنوعی', language:'زبان', theme:'تغییر رنگ نمایش',
  role:'استودیوی مستقل تکنالوژی · کابل',
  headlines:['محصولات خود را می‌سازیم.','محصول شما را هم می‌سازیم.'],
  intro:'نقش برای مؤسسه‌ها و بنیان‌گذاران نرم‌افزار می‌سازد و همان دقت مهندسی را در ساخت محصولات خودش به کار می‌برد.',
  built:'محصولات استودیو',status:['وب‌سایت عمومی رزرو','فروشگاه عمومی','محصول و راهنمای عمومی'],
  brief:'در چه کارهایی کمک می‌کنیم؟',lab:'استودیوی هوش مصنوعی نقش',labKicker:'۰۱ / تحقیق و توسعه',
  labDesc:'بخش تخصصی هوش مصنوعی نقش ابزارهای خودش را می‌سازد و می‌آزماید. خدمات مهندسی هوش مصنوعی برای مشتریان در دسترس است؛ محصولات خود استودیو هنوز در حال توسعه‌اند.',
  labCta:'آشنایی با استودیوی هوش مصنوعی نقش',visit:'دیدن استودیوی هوش مصنوعی',service:'دیدن خدمات مهندسی هوش مصنوعی',
  labHeading:'خانهٔ ما برای هوش مصنوعی کاربردی',labStatus:'محصولات در حال توسعه',
  labIntro:'استودیوی هوش مصنوعی نقش بخش تخصصی ماست. از ابزارها نمونه می‌سازیم، عملکردشان را می‌سنجیم و تصمیم می‌گیریم کدام آمادهٔ عرضه است.',
  labIndex:[['در دسترس','خدمات مهندسی هوش مصنوعی','برای ساخت نمونه، خودکارسازی یک روند کاری یا ارزیابی یک ابزار با ما کار کنید.'],['در حال توسعه','محصولات هوش مصنوعی نقش','ابزارهای هوش مصنوعی خودمان در این وب‌سایت برای استفادهٔ عمومی عرضه نشده‌اند. وضعیت فعلی را از وب‌سایت بخش ببینید.']],
  projectsNav:'همهٔ محصولات و نمونه‌کارها',
 },
 ps:{
  navAI:'د مصنوعي ځیرکتیا سټوډیو', language:'ژبه', theme:'د رنګ بڼه بدله کړئ',
  role:'د ټکنالوژۍ خپلواکه سټوډیو · کابل',
  headlines:['خپل محصولات جوړوو.','ستاسې هم درته جوړوو.'],
  intro:'نقش د ادارو او بنسټ‌اېښودونکو لپاره سافټویر جوړوي، او د خپلو محصولاتو په جوړولو کې هم له هماغې انجینري پاملرنې کار اخلي.',
  built:'د سټوډیو محصولات',status:['د بکینګ عامه وېب‌پاڼه','عامه پلورنځی','عامه محصول او لارښود'],
  brief:'په کومو کارونو کې مرسته کوو؟',lab:'د نقش د مصنوعي ځیرکتیا سټوډیو',labKicker:'۰۱ / څېړنه او پراختیا',
  labDesc:'زموږ د مصنوعي ځیرکتیا ځانګړې څانګه خپل وسایل جوړوي او ازمويي. د مشتریانو لپاره انجینري خدمتونه شته؛ د سټوډیو خپل AI محصولات لا تر کار لاندې دي.',
  labCta:'د نقش د مصنوعي ځیرکتیا سټوډیو وپېژنئ',visit:'د مصنوعي ځیرکتیا سټوډیو وګورئ',service:'د مصنوعي ځیرکتیا انجینري خدمتونه',
  labHeading:'د عملي مصنوعي ځیرکتیا لپاره زموږ څانګه',labStatus:'محصولات تر کار لاندې دي',
  labIntro:'دا زموږ د مصنوعي ځیرکتیا ځانګړې څانګه ده. د وسایلو بېلګې جوړوو، کار یې سنجوو او ګورو چې کوم یې خپرېدو ته چمتو دي.',
  labIndex:[['اوس شته','د مصنوعي ځیرکتیا انجینري خدمتونه','د یوې کاري بېلګې جوړولو، د کار اتومات کولو یا د یوه وسیله ازمېښت لپاره راسره کار وکړئ.'],['تر کار لاندې','د نقش د مصنوعي ځیرکتیا محصولات','زموږ خپل AI وسایل دلته د عام استعمال لپاره نه دي خپاره شوي. د اوسنۍ وضعې لپاره د څانګې وېب‌پاڼه وګورئ.']],
  projectsNav:'ټول کارونه او محصولات',
 },
}

export function labDrawing(){
 const lines=Array.from({length:17},(_,i)=>{
  const y=27+i*12, bend=(i-8)*4
  return `<path d="M0 ${y} C 125 ${y} 103 ${124+bend} 228 ${124+bend} S 318 ${242-y} 465 ${242-y}" opacity="${i%4===0?.94:.32}"/>`
 }).join('')
 return `<svg class="lab-drawing" viewBox="0 0 465 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none"><g stroke="currentColor" stroke-width=".75">${lines}</g><circle cx="228" cy="124" r="5" fill="currentColor"/><circle cx="228" cy="124" r="15" stroke="currentColor" stroke-width=".5"/></svg>`
}

export function labPage(lang){
 const t=editorial[lang]
 return `<section class="ai-hero"><div><p class="eyeline">${t.labKicker}</p><h1>${t.labHeading}</h1><p class="hero-lead">${t.labIntro}</p><a class="primary-action" href="${aiLink}">${t.visit} ${outbound}</a></div>${labDrawing()}</section>
 <section class="ai-rows" aria-label="${t.lab}">${t.labIndex.map(([label,title,desc],i)=>`<article><p class="eyeline"><span class="status-dot" aria-hidden="true"></span>${label}</p><div><h2>${title}</h2><p>${desc}</p><a class="text-link" href="${i?aiLink:'#services/ai-automation'}">${i?t.visit:t.service}</a></div></article>`).join('')}</section>`
}

export function labStrip(lang){
 const t=editorial[lang]
 return `<section class="wrap ai-band" aria-labelledby="lab-heading"><div><p class="eyeline">${t.labKicker}</p><h2 id="lab-heading">${t.lab}</h2><p class="lab-description">${t.labDesc}</p><a class="text-link" href="#ai-studio">${t.labCta} ${outbound}</a></div>${labDrawing()}</section>`
}
