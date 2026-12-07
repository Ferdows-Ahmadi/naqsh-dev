import { defineConfig } from 'vite'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { renderDocument, pageAt, sitemap } from './scripts/studio-pages.js'
import { languages } from './src/locale.js'
import { renderPublishingPages } from './scripts/publishing.js'
import { routes, directory } from './src/routes.js'

export default defineConfig(({command})=>({
  base:'./',
  plugins:[{
    name:'studio-static-pages',
    transformIndexHtml:{
      order:'post',
      handler(html,context){
        if(command!=='serve')return html
        const path=new URL(context.originalUrl||context.path,'http://localhost').pathname
        const entry=pageAt(path)
        return entry?renderDocument(html,entry.route,entry.lang):html
      },
    },
    async writeBundle(options){
      const build=resolve(options.dir||'dist')
      const template=await readFile(join(build,'index.html'),'utf8')
      if(!template.includes('<!--studio-body-->'))throw new Error('Missing studio page template.')
      for(const route of routes)for(const lang of languages){
        const folder=join(build,directory(route,lang))
        await mkdir(folder,{recursive:true})
        await writeFile(join(folder,'index.html'),renderDocument(template,route,lang),'utf8')
      }
      await renderPublishingPages(build)
      await writeFile(join(build,'sitemap.xml'),sitemap())
    },
  }],
}))
