// @ts-check
import prettierConfig from 'eslint-config-prettier'

Object.groupBy ??= (items, callback) => {
  const grouped = Object.create(null)

  for (const [index, item] of Array.from(items).entries()) {
    const key = callback(item, index)
    grouped[key] ??= []
    grouped[key].push(item)
  }

  return grouped
}

const { default: withNuxt } = await import('./.nuxt/eslint.config.mjs')

export default withNuxt(
  prettierConfig
)
