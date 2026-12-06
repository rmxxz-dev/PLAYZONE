import { readFileSync } from 'node:fs'

const app = readFileSync(new URL('../src/App.tsx', import.meta.url), 'utf8')
const match = app.match(/const games: Game\[\] = \[([\s\S]*?)\n\]\nconst categories/)
if (!match) throw new Error('Could not locate the game catalog in src/App.tsx')

const entries = [...match[1].matchAll(/\{title:'([^']+)',category:'([^']+)',emoji:'([^']+)',color:'([^']+)',description:'([^']+)'/g)]
const titles = entries.map(([, title]) => title)
const categories = [...new Set(entries.map(([, , category]) => category))]
const slug = (title) => title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

if (entries.length !== 57) throw new Error(`Expected 57 games, found ${entries.length}`)
if (new Set(titles).size !== titles.length) throw new Error('Duplicate game titles found')
if (new Set(titles.map(slug)).size !== titles.length) throw new Error('Duplicate game URL slugs found')
if (categories.length !== 7) throw new Error(`Expected 7 categories, found ${categories.length}`)
if (entries.some(([, title, category, emoji, color, description]) => !title || !category || !emoji || !color || !description)) {
  throw new Error('A game is missing required catalog information')
}

const categoryMeta = app.match(/const categoryMeta = \[([\s\S]*?)\]\n/)
if (!categoryMeta) throw new Error('Could not locate category metadata')
const displayedCategories = [...categoryMeta[1].matchAll(/name:'([^']+)'/g)].map(([, name]) => name)
if (displayedCategories.length !== 7) throw new Error(`Expected 7 displayed categories, found ${displayedCategories.length}`)
if (displayedCategories.some((name) => !categories.includes(name))) throw new Error('A displayed category has no games')

console.log(`PLAYZONE catalog check passed: ${entries.length} unique games across ${categories.length} categories.`)
for (const category of categories) {
  const count = entries.filter(([, , itemCategory]) => itemCategory === category).length
  console.log(`- ${category}: ${count} games`)
}
