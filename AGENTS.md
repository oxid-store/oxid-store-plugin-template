# <Nome do plugin>: instruções de integração

Este arquivo é opcional. Ele vai dentro do `.oxid`, aparece no Admin e pode ser lido por agentes de IA via MCP.
Escreva para quem vai integrar o plugin. Máximo de 64 KB. Nunca coloque segredos aqui.

## O que o plugin faz

Calcula um frete fixo por pedido.

## Rota

`POST /api/v1/storefront/shipping/rates`

```json
{ "origin_zip": "01310100", "dest_zip": "20040002", "items": [{ "sku": "ABC", "quantity": 1, "weight_grams": 300 }] }
```

## Regras para o front-end

1. Valores monetários são inteiros em centavos.
2. A resposta traz uma lista por plugin de frete ativo.
