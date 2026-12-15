// Normalize CMS tag entries before generating routes and labels.
const kebabCase = require('lodash/kebabCase')
const aliases = {
  ecofriendly: 'eco-friendly',
  sustainablewedding: 'sustainable-wedding',
  sustainableevent: 'sustainable-event',
  weddingmusic: 'wedding-music',
}

function normalizeTags(values) {
  const entries = Array.isArray(values) ? values : [values]
  const slugs = entries
    .filter(value => typeof value === 'string')
    .reduce((all, value) => all.concat(value.split(/[#;,]+/)), [])
    .map(value => kebabCase(value.trim()))
    .filter(Boolean)
    .map(slug => Object.prototype.hasOwnProperty.call(aliases, slug) ? aliases[slug] : slug)
  return Array.from(new Set(slugs))
}

function tagLabel(slug) {
  const words = slug.replace(/-/g, ' ')
  return words.charAt(0).toUpperCase() + words.slice(1)
}

module.exports = { normalizeTags, tagLabel }
