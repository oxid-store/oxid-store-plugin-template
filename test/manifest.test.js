// Confere o manifest contra as regras que o OxidStore aplica na instalação.
const { test } = require('node:test')
const assert = require('node:assert')
const manifest = require('../manifest.json')

const REQUIRED = {
  payment: ['create_payment', 'handle_webhook'],
  shipping: ['calculate_rates'],
  storage: ['upload_object', 'delete_object'],
  address: ['lookup_address'],
  event_hook: [],
}

test('slug e tipo são válidos', () => {
  assert.match(manifest.slug, /^[a-z0-9-]{1,64}$/)
  assert.ok(manifest.type in REQUIRED, `tipo inválido: ${manifest.type}`)
})

test('exporta as funções exigidas pelo tipo', () => {
  const bundle = require('../dist/index.js')
  for (const name of REQUIRED[manifest.type]) assert.strictEqual(typeof bundle[name], 'function', name)
})
