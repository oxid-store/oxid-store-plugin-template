# OxidStore plugin template

Ponto de partida para um plugin [OxidStore](https://github.com/oxid-store/oxid-store) em TypeScript (Extism JS PDK). O exemplo é um frete fixo.

## Começar

1. Clique em **Use this template** no GitHub.
2. Ajuste `manifest.json` (`slug`, `name`, `type`, `permissions`, `config_schema`).
3. Escreva as funções em `src/index.ts` e declare cada uma em `src/plugin.d.ts`.
4. Atualize `test/plugin.test.js` e o `AGENTS.md`.
5. Rode `./build.sh`. Precisa só do Docker (x86_64).
6. Envie `dist/<slug>.oxid` em `/admin/plugins`, confira e ative.

## Tipos de plugin

| `type` | Funções exigidas |
| :--- | :--- |
| `payment` | `create_payment`, `handle_webhook` |
| `shipping` | `calculate_rates` |
| `storage` | `upload_object`, `delete_object` |
| `address` | `lookup_address` |
| `event_hook` | nenhuma (o core ainda não executa) |

Os formatos de entrada e saída estão no [guia de plugins](https://github.com/oxid-store/oxid-store/blob/main/docs/PLUGINS_GUIDE.md) e em `core/src/plugins/traits.rs`. Exemplo real de `address`: [oxid-store-plugin-viacep](https://github.com/oxid-store/oxid-store-plugin-viacep).

## Categoria e versão

| Campo | Regra |
| :--- | :--- |
| `version` | Obrigatório, SemVer (`1.2.0`). Aumente a cada mudança: a mesma versão com outro conteúdo é recusada. |
| `category` | `payments`, `shipping`, `address`, `storage`, `marketing`, `fiscal` ou `other`. Sem o campo, vem do `type`. |
| `min_oxidstore_version` | Opcional. O OxidStore mais antigo que isso recusa o pacote. |

O Admin guarda as 5 últimas versões e permite restaurar qualquer uma.

## Limites do sandbox

- Runtime QuickJS: sem APIs do Node.
- HTTP síncrono via `Http.request`, só para os domínios em `permissions`.
- 10 s e 64 MB por chamada.

## Testes sem Docker

```bash
npm ci && npm run typecheck && npm run bundle && npm test
```
