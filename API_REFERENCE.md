# Referência Técnica de Dados, Estado e Automação (`API_REFERENCE.md`)

**Versão:** `v2.5.0`

Embora o **Cockpit Skyrim SE 2026 — Xbox Series S** seja uma aplicação web `100%` estática hospedada no GitHub Pages (sem backend proprietário nem coleta de dados), este documento especifica formalmente os **3 contratos técnicos** utilizados pelo painel:
1. Schema do Manifesto Binário Auditado (`data/verified_v2_manifest.json` e `window.MODS`).
2. Schema de Persistência Local (`localStorage` indexado por UUID + Exportação/Importação JSON).
3. Endpoints Públicos da **Bethesda.net UGC Mods REST API v2** acionados exclusivamente no navegador do próprio usuário pelos scripts opcionais de automação da aba *3. Ajuste / Sync V2.5*.

---

## 1. Contrato do Manifesto de Mods (`data/verified_v2_manifest.json`)

Cada um dos `87` itens ordenados de `#01` a `#87` segue a estrutura auditada diretamente nos cabeçalhos binários `.ckm` / `TES4` / `.bsa`:

```json
{
  "id": 52,
  "bnetId": "91a34e6a-f189-40ee-813f-841e0b8eca23",
  "legacyId": null,
  "title": "Wildlands Renewal - DCE Version (Grass Only)",
  "author": "CegoPorts",
  "published": true,
  "deleted": false,
  "marketplace": false,
  "bytes": 252882411,
  "sizeMb": 241.17,
  "files": [
    "Groundcover.esp",
    "Groundcover.ini",
    "Groundcover_xbox.bsa"
  ],
  "deps": [
    "Skyrim.esm",
    "Update.esm",
    "Dragonborn.esm"
  ]
}
```

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | `number` (`1..87`) | Posição estrita na Logical Load Order (`LLO2`), onde `1` = topo e `87` = rodapé no Xbox. |
| `bnetId` | `string` (UUID v4) | Identificador canônico do pacote Xbox em `https://creations.bethesda.net/en/skyrim/details/{bnetId}`. |
| `legacyId` | `number \| null` | ID numérico legado (pré-2024) usado como metadado secundário de *bookmark*. |
| `bytes` / `sizeMb` | `number` | Tamanho binário real do arquivo `.ckm` de Xbox (`XBOXSERIESX` / `XBOXONE`). |
| `files` | `string[]` | Plugins (`.esm`/`.esp`/`.esl`), arquivos `.ini` e `.bsa` extraídos na partição `Data\` do console. |
| `deps` | `string[]` | Lista de *Master Files* (`TES4/MAST`) exigidos acima da posição `id`. |

---

## 2. Contrato de Estado do Usuário (`localStorage` & Backup `.json`)

- **Chave `localStorage`:** `skyrim_se_2026_xbox_cockpit_v2_ultra`
- **Indexação Resiliente por UUID (`v2.3.0+`):** As marcações de cada mod são gravadas pela chave `mod.bnetId` (com leitura retrocompatível de `state.mods[id]`), preservando o progresso do usuário entre upgrades (`v2.3.1` → `v2.5.0`) mesmo quando os números de slot mudam.
- **Formato de Exportação (`skyrim_se_2026_xbox_progresso.json`):**

```json
{
  "mods": {
    "fe05e888-47cb-445d-a070-bb3aa5765c99": { "web": true, "dl": true, "ord": true },
    "91a34e6a-f189-40ee-813f-841e0b8eca23": { "web": true, "dl": true, "ord": true }
  },
  "calib": {
    "c1": true,
    "c2": true,
    "c4": true
  }
}
```

### Regras de Cascata de Estado (`toggleStage(id, stage)`)
- Marcar `ord = true` (`3. #LLO`) marca automaticamente `web = true` e `dl = true`.
- Marcar `dl = true` (`2. Xbox`) marca automaticamente `web = true`.

---

## 3. Funções Públicas da Interface (`index.html`)

| Função Global | Parâmetros | Comportamento |
| :--- | :--- | :--- |
| `switchTab(tab)` | `'llo' \| 'size' \| 'auto' \| 'enb'` | Alterna entre Ordem LLO2 (`#01→#87`), Ordem por Tamanho, Ajuste/Sync V2.5 e Calibração Cinema/DAWN. |
| `toggleStage(id, stage)` | `id: 1..87`, `stage: 'web' \| 'dl' \| 'ord'` | Alterna etapa concluída do mod (indexado por `bnetId`), recalcula barras de progresso/espaço e salva no `localStorage`. |
| `markWebOnOpen(id)` | `id: 1..87` | Marca `web = true` de forma assíncrona (`80ms`) ao seguir o link nativo `<a target="_blank">` sem bloquear a navegação mobile. |
| `copyText(txt, label)` | `txt: string`, `label: string` | Cópia resiliente em 3 níveis: `navigator.clipboard.writeText` (HTTPS GitHub Pages) → `document.execCommand('copy')` → Modal selecionável. |
| `exportState()` / `importState(ev)` | — | Exporta ou restaura o progresso completo entre PC e celular via arquivo `.json`. |

---

## 4. Endpoints Bethesda.net Consumidos pelos Scripts de Console (`Aba 3`)

Os scripts gerados na aba **3. Ajuste / Sync V2.5** executam **exclusivamente dentro da aba autenticada do usuário** em `https://creations.bethesda.net/en/skyrim/library` (nenhuma credencial transita pelo GitHub Pages):

| Método & Endpoint (`https://api.bethesda.net`) | Finalidade | Payload / Query |
| :--- | :--- | :--- |
| `PUT /dwemer/attunement/v1/authenticate` | Renova/obtém o `idToken` (`Bearer`) a partir do cookie de sessão da Bethesda caso não esteja em memória na árvore React/Riot. | `{}` (`credentials: "include"`) |
| `GET /ugcmods/v2/content/subscribe` | Lista paginada dos mods atualmente inscritos na `My Library` do Xbox (`product=SKYRIM&page=1..10&size=100`). | Query string + Header `x-bnet-product: SKYRIM` |
| `PUT /ugcmods/v2/content/{bnetId}/preference` | Inscreve (`subscribe: true`) ou remove (`subscribe: false`) um pacote específico na `My Library` sincronizada com o console. | `{"preferences": {"subscribe": true \| false}}` |
