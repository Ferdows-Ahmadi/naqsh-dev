export const languages=['en','fa','ps']
export const languageTag=lang=>({en:'en',fa:'fa-AF',ps:'ps-AF'})[lang]
export const direction=lang=>lang==='en'?'ltr':'rtl'
export const languageKey='naqsh-language'
export const themeKey='naqsh-theme'

/** @param {{ saved?: string, preferences?: string[], timeZone?: string }} options */
export function inferLanguage({ saved, preferences=[], timeZone='' }={}) {
  if(languages.includes(saved)) return saved
  const tags=preferences.map(tag=>String(tag).toLowerCase().replaceAll('_','-'))
  const af=timeZone.toLowerCase()==='asia/kabul'||tags.some(tag=>tag.split('-').includes('af'))
  for(const tag of tags){
    const prefix=tag.split('-')[0]
    if(prefix==='ps')return 'ps'
    if(prefix==='fa'||prefix==='prs')return 'fa'
    if(prefix==='en'&&!af)return 'en'
    if(prefix==='en'&&af)continue
  }
  return af?'fa':'en'
}
