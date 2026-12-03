// Roda o bundle no Node com um `Host` falso. Não substitui o teste no sandbox.
const { test } = require('node:test')
const assert = require('node:assert')

function call(name, input) {
  let output
  globalThis.Host = { inputString: () => JSON.stringify(input), outputString: (s) => (output = s) }
  require('../dist/index.js')[name]()
  return JSON.parse(output)
}

test('calculate_rates usa o preço configurado', () => {
  const rates = call('calculate_rates', {
    origin_zip: '01310100',
    dest_zip: '20040002',
    items: [],
    config: { flat_price_cents: '2500' },
  })
  assert.strictEqual(rates[0].price_cents, 2500)
})
