# Skyrim SE 2026 "Cockpit Dual-Console: Series S (15 GB) & Xbox One Fat (5 GB)" — Load Order & Automação (`v2.6.0`)

[![Deploy Cockpit to GitHub Pages](https://github.com/osiriscaio/Skyrim_Xbox_Series_S_loadorder/actions/workflows/pages.yml/badge.svg)](https://github.com/osiriscaio/Skyrim_Xbox_Series_S_loadorder/actions/workflows/pages.yml)

Curadoria técnica, auditoria binária (`.ckm` / `.esp` / `.bsa` / `.ini` / `.swf`) e **Cockpit Interativo Dual-Console Mobile-First** para transformar *Skyrim Special Edition Padrão* (Jogo Base + 4 Creations gratuitas nativas do patch 1.6, **sem exigir o upgrade pago Anniversary Edition**) em uma experiência medieval cinematográfica e mágica tanto no **Xbox Series S / X (`15,00 GB` Cap • `~8,0 GB` GDDR6)** quanto no **Xbox One Fat / S (`5,00 GB` Cap • `~5,0 GB` DDR3)**!

---

## 🌐 Acesse o Painel Interativo (Celular, Tablet ou PC)

👉 **Cockpit Online (GitHub Pages):** **[https://osiriscaio.github.io/Skyrim_Xbox_Series_S_loadorder/](https://osiriscaio.github.io/Skyrim_Xbox_Series_S_loadorder/)**

- **Seleção Guiada no 1º Acesso + Seletor no Cabeçalho:** Ao abrir o Cockpit, escolha entre **Xbox Series S / X (`15 GB`)** ou **Xbox One Fat / S (`5 GB`)** — toda a interface (cores, lista LLO2, teto de espaço, scripts `Smart-Sync` e calibração in-game) adapta-se instantaneamente em 1 clique!
- **Dica Mobile (App de Tela Inicial):** No Safari (iPhone) ou Chrome (Android), abra o link acima e escolha **"Adicionar à Tela de Início"** para acompanhar no sofá com o controle do Xbox.

---

## 🚀 Destaques Implementados na Versão `v2.6.0` (Dual-Console & Instalação Limpa do Zero)

1. **Modal de Boas-Vindas & Seletor Dual-Console no Header (`Series S` ⇄ `Xbox One Fat`):**
   - Modal inicial limpa (`role="dialog"`) e seletor persistente no cabeçalho alternando entre **Xbox Series S / X** (tema Azul `#38bdf8`) e **Xbox One Fat / S** (tema Verde `#22c55e`), preservando automaticamente o progresso compartilhado por UUID (`bnetId`) no `localStorage`.
2. **Nova Edição Dedicada para Xbox One Fat / S (`61` Mods • `3,77 GiB` / `5,00 GB` • `~1,23 GiB` Livres!):**
   - Mantém **100% da mesma mentalidade e base** do Series S (*USSEP*, *SWF*, *Reforging*, **Pacote Magos Grandiosos** completo, *SRP Architecture 1k512*, *Simply Realistic Armors*, *Verolevi + 360°*, *DAWN v2 + DVLaSS + Picta + Window Shadows RT + Luminosity + RLO*, *Debug Menu* e *Cheat Room*), adaptando exclusivamente os gargalos de memória DDR3 e CPU Jaguar (`1.75 GHz`):
     - `A SMIM Against God` (`181,8 MB`) + `Skytone Myriad Performance` (`74,8 MB`) + `Skytone Cubemaps` (`0,86 MB`).
     - `SRP Dungeons 1k512` + `Tamrielic Textures 1K + Green Option` + `New Legion 1k` + `Unplayable Faction Armors 1k` + `Bella Beauty` (sem `Pandorable 859 MB` nem `Fluffworks 2K`).
     - `Skoglendi (Green Tundra)` + **`Less Grass 60 Version`** (`iMinGrassSize=60`) + `Mari's Flora 1K` + **`Happy Little Trees - Larger Trees`** (contagem vanilla de árvores = `30 FPS` travados!).
     - **`Spaghetti's AIO / Capitals and Towns of Skyrim / Trees in Cities`** (`4,15 MB`, zero CTD em Whiterun/Windhelm!) + `Lanterns of Skyrim SE` + `Divine Embers HD`.
3. **Aba `3. Instalação do Zero / Sync` 100% Reestruturada para Recomeçar Hoje:**
   - Roteiro linear em **4 etapas** que se adapta automaticamente ao console ativo:
     - **Passo 1:** Script 1-clique para **zerar 100% da `My Library`** na Bethesda.net (`F12`).
     - **Passo 2:** Script **`Smart-Sync`** dinâmico que inscreve e audita `87/87` (Series S) ou `61/61` (Xbox One Fat) no servidor da Bethesda.
     - **Passo 3:** Limpar *Espaço Reservado* no Xbox (`15,0 GB` / `5,0 GB` anti-*Ghost Space*) e baixar tudo em lote.
     - **Passo 4:** Montar o Load Order em **Modo Offline + `Quit` + Hard Reset** + botão **"Copiar Lista Ordenada (.txt)"** e tabela comparativa entre os dois consoles.
4. **Edição Xbox Series S / X Consolidada (`v2.5.0` → `v2.6.0` — `87` Mods • `7,16 GiB` / `15,00 GB` • `~7,84 GiB` Livres):**
   - Arquitetura `SRP 1k512` + `Myriad Performance`, Pacote Magos Grandiosos, `Wildlands Renewal - DCE + Green Tundra`, `Fabled Forests of Mythic Proportions 1K`, `Fortified + Capital Whiterun + Great Cities + JK's Skyrim`, Pacote Cinematográfico completo (`Dialogue ReShaped`, `360° Walk`, `Verolevi`, `Picta`, `DVLaSS`, `Volumetric Mists`, `R.A.S.S.`, `Window Shadows RT + Luminosity + RLO`), `Modern Brawl Bug Fix`, `Insignificant Object Remover` e `Debug Menu`.

---

## 📊 Resumo Comparativo dos Manifestos Auditados (`v2.6.0`)

| Métrica | Xbox Series S / X (`15 GB` Cap) | Xbox One Fat / S (`5 GB` Cap) |
| :--- | :--- | :--- |
| **Edição Compatível** | *Skyrim SE Padrão* (1.6+, zero AE pago) | *Skyrim SE Padrão* (1.6+, zero AE pago) |
| **Total de Creations (LLO2)** | **`87` mods** (`#01` → `#87`) | **`61` mods** (`#01` → `#61`) |
| **Tamanho Binário Total (`.ckm`)** | **`7,16 GiB`** (`7,69 GB`) / `15,00 GB` | **`3,77 GiB`** (`4,04 GB`) / `5,00 GB` |
| **Folga Livre (Regra Espaço Duplo)** | **`~7,84 GiB` livres** (`> 9×` maior arquivo) | **`~1,23 GiB` livres** (`> 1,8×` maior arquivo) |
| **Perfil de Performance Alvo** | `1440p @ 45–60 FPS` (`~8,0 GB` GDDR6) | `1080p @ 30 FPS` (`~5,0 GB` DDR3 • Jaguar) |
| **Integridade `TES4/MAST` & `.swf`** | **`0` erros • `0` `.swf` perigosos** | **`0` erros • `0` `.swf` perigosos** |

---

## 📂 Estrutura do Repositório

```text
├── index.html                                           # Cockpit Dual-Console V2.6.0 (GitHub Pages)
├── assets/
│   └── tailwindcss.min.js                               # Motor de estilos local (zero dependência externa)
├── data/
│   ├── verified_v2_manifest.json                        # Manifesto binário canônico Series S (87 mods)
│   └── verified_xb1_fat_manifest.json                   # Manifesto binário canônico Xbox One Fat (61 mods)
├── docs/
│   ├── load_order_fotorrealista_2026_xbox_series_s.md   # Blueprint LLO2 Series S (87 mods • 7,16 GiB)
│   ├── load_order_xbox_one_fat_5gb.md                   # Blueprint LLO2 Xbox One Fat (61 mods • 3,77 GiB)
│   └── planning/
│       ├── plano_impl_v1.md .. plano_impl_v5.md         # Planos versionados de evolução (v2.1 -> v2.6)
├── scripts/
│   └── validate_repo.js                                 # Suíte Gatekeeper Dual-Console (npm test)
├── API_REFERENCE.md                                     # Contratos JSON, PROFILES, LocalStorage e API v2
├── CHANGELOG.md                                         # Histórico de versões (v1.0.0 -> v2.6.0)
└── TESTING.md                                           # Evidências binárias, JS VM, VRAM/DDR3 e WCAG 2.2 AA
```

---

## 🛠️ Validação Local

```powershell
# Valida JS VM (ambos consoles), paridade 87/87 + 61/61, linker TES4/MAST e segurança
npm test
```

Consulte também:
- 📖 [Blueprint Xbox Series S (`87` mods • `7,16 GiB`)](docs/load_order_fotorrealista_2026_xbox_series_s.md)
- 🕹️ [Blueprint Xbox One Fat / S (`61` mods • `3,77 GiB`)](docs/load_order_xbox_one_fat_5gb.md)
- 🔌 [Referência Técnica (`API_REFERENCE.md`)](API_REFERENCE.md)
- 🧪 [Relatório de Testes (`TESTING.md`)](TESTING.md)
