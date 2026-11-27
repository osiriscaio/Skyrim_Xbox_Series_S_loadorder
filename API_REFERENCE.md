# Referência Técnica de Dados, Estado e Automação (`API_REFERENCE.md`)

**Versão:** `v2.6.0`

Embora o **Cockpit Skyrim SE 2026 — Dual-Console (`Xbox Series S` & `Xbox One Fat`)** seja uma aplicação web `100%` estática hospedada no GitHub Pages (sem backend proprietário nem coleta de dados), este documento especifica formalmente os **3 contratos técnicos** utilizados pelo painel:
1. Schema dos Manifestos Binários Auditados (`data/verified_v2_manifest.json`, `data/verified_xb1_fat_manifest.json` e `window.PROFILES`).
2. Schema de Persistência Local (`localStorage` indexado por UUID + `selectedConsole` + Exportação/Importação JSON).
3. Endpoints Públicos da **Bethesda.net UGC Mods REST API v2** acionados exclusivamente no navegador do próprio usuário pelos scripts da aba *3. Instalação do Zero / Sync*.

---

## 1. Contrato dos Manifestos Binários (`data/*.json`)

O repositório publica dois manifestos canônicos com o mesmo schema auditado nos cabeçalhos binários `.ckm` / `TES4` / `.bsa`:
- `data/verified_v2_manifest.json` — **Xbox Series S / X** (`87` itens • `7,16 GiB` / `15,00 GB`).
- `data/verified_xb1_fat_manifest.json` — **Xbox One Fat / S** (`61` itens • `3,77 GiB` / `5,00 GB`).

```json
{
  "id": 47,
  "bnetId": "060bbe7b-e9cb-4166-9a6c-49214ed13258",
  "legacyId": null,
  "title": "Spaghetti's AIO / Capitals and Towns of Skyrim / Trees in Cities",
  "author": "Ballsnaps1",
  "published": true,
  "deleted": false,
  "marketplace": false,
  "bytes": 4348701,
  "sizeMb": 4.15,
  "files": ["SCT.esp"],
  "deps": ["Skyrim.esm", "Update.esm", "Dawnguard.esm", "HearthFires.esm", "Dragonborn.esm", "ccbgssse001-fish.esm"]
}
```

| Campo | Tipo | Descrição |
| :--- | :--- | :--- |
| `id` | `number` | Posição estrita na Logical Load Order (`1..87` no Series S; `1..61` no Xbox One Fat). |
| `bnetId` | `string` (UUID v4) | Identificador canônico em `https://creations.bethesda.net/en/skyrim/details/{bnetId}`. |
| `legacyId` | `number \| null` | ID numérico legado (pré-2024) usado como metadado secundário de *bookmark*. |
| `bytes` / `sizeMb` | `number` | Tamanho binário real do arquivo `.ckm` de Xbox (`XBOXONE` / `XBOXSERIESX`). |
| `files` | `string[]` | Plugins (`.esm`/`.esp`/`.esl`), arquivos `.ini` e `.bsa` extraídos na partição `Data\` do console. |
| `deps` | `string[]` | Lista de *Master Files* (`TES4/MAST`) exigidos acima da posição `id`. |

---

## 2. Contrato de Estado do Usuário (`localStorage` & Backup `.json`)

- **Chave `localStorage`:** `skyrim_se_2026_xbox_cockpit_v2_ultra`
- **Indexação Resiliente por UUID (`bnetId`):** As marcações de cada mod são gravadas por `mod.bnetId`, compartilhando progresso automaticamente entre os ~47 mods comuns às duas edições (`series_s` e `xb1_fat`).
- **Formato de Exportação (`skyrim_se_2026_xbox_progresso.json`):**

```json
{
  "selectedConsole": "series_s",
  "mods": {
    "fe05e888-47cb-445d-a070-bb3aa5765c99": { "web": true, "dl": true, "ord": true }
  },
  "calib": {
    "s_c1": true,
    "x_c1": false
  }
}
```

---

## 3. Funções Públicas da Interface (`index.html`)

| Função Global | Parâmetros | Comportamento |
| :--- | :--- | :--- |
| `selectConsole(key, fromModal)` | `key: 'series_s' \| 'xb1_fat'`, `fromModal: boolean` | Alterna o perfil ativo (`PROFILES[key]`), atualiza cor de destaque (`--primary`), re-renderiza listas, barra de espaço, calibração e regenera o script `Smart-Sync`. |
| `openConsoleModal()` / `closeConsoleModal()` | — | Abre ou fecha a modal de seleção/comparação de videogame (`#consoleSelectModal`). |
| `switchTab(tab)` | `'llo' \| 'size' \| 'auto' \| 'enb'` | Alterna entre Ordem LLO2, Por Tamanho, Instalação do Zero / Sync e Calibração Cinema/DAWN. |
| `toggleStage(id, stage)` | `id: number`, `stage: 'web' \| 'dl' \| 'ord'` | Alterna etapa concluída do mod (indexado por `bnetId`) com cascata `ord → dl → web`. |
| `copyPlainTextOrder()` | — | Copia a lista completa ordenada (`#01→#XX`) do console ativo em texto puro `.txt`. |
| `copyClearLibraryScript()` / `copyAutomationScript()` | — | Copia os scripts do Passo 1 (Zerar Library) e Passo 2 (Smart-Sync do console ativo). |
| `exportState()` / `importState(ev)` | — | Exporta ou restaura o progresso completo (incluindo console selecionado) via `.json`. |

---

## 4. Endpoints Bethesda.net Consumidos pelos Scripts de Console (`Aba 3`)

Executados **exclusivamente na aba autenticada do usuário** em `https://creations.bethesda.net/en/skyrim/library`:

| Método & Endpoint (`https://api.bethesda.net`) | Finalidade | Payload / Query |
| :--- | :--- | :--- |
| `PUT /dwemer/attunement/v1/authenticate` | Obtém/renova o `idToken` (`Bearer`) a partir do cookie da sessão logada. | `{}` (`credentials: "include"`) |
| `GET /ugcmods/v2/content/subscribe` | Lista paginada dos mods inscritos na `My Library` (`product=SKYRIM`). | Query string + `x-bnet-product: SKYRIM` |
| `PUT /ugcmods/v2/content/{bnetId}/preference` | Inscreve (`subscribe: true`) ou remove (`subscribe: false`) um pacote específico. | `{"preferences": {"subscribe": true \| false}}` |
