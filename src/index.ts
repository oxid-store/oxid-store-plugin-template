// Exemplo: plugin `shipping` com frete fixo. Troque pelo seu código.
// Os tipos válidos e os exports de cada um estão no README.

interface RatesInput {
  origin_zip: string
  dest_zip: string
  items: { sku: string; quantity: number; weight_grams: number }[]
  config: { flat_price_cents?: number | string }
}

export function calculate_rates(): number {
  const input: RatesInput = JSON.parse(Host.inputString())
  // O Admin pode salvar campos numéricos como texto.
  const price = Number(input.config.flat_price_cents ?? 1990)
  if (!Number.isInteger(price) || price < 0) throw new Error('flat_price_cents inválido')

  Host.outputString(
    JSON.stringify([
      { service_code: 'flat', service_name: 'Frete fixo', price_cents: price, estimated_days: 5 },
    ]),
  )
  return 0
}
