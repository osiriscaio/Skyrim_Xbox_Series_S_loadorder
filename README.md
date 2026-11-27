# Skyrim SE 2026 "Cinema Mítico, Magos Grandiosos & VRAM-Safe" — Xbox Series S Load Order & Cockpit (`v2.5.0`)

[![Deploy Cockpit to GitHub Pages](https://github.com/osiriscaio/Skyrim_Xbox_Series_S_loadorder/actions/workflows/pages.yml/badge.svg)](https://github.com/osiriscaio/Skyrim_Xbox_Series_S_loadorder/actions/workflows/pages.yml)

Curadoria técnica, auditoria binária (`.ckm` / `.esp` / `.bsa` / `.ini` / `.swf`) e **Cockpit Interativo Mobile-First** para transformar *Skyrim Special Edition Padrão* (Jogo Base + 4 Creations gratuitas nativas do patch 1.6, **sem exigir o upgrade pago Anniversary Edition**) em uma experiência medieval cinematográfica mítica no **Xbox Series S**, calibrada simultaneamente para os **15,00 GB** de *Reserved Space* em SSD e para o teto físico de **`~8,0 GB` de memória unificada GDDR6 (RAM + VRAM)** do console.

---

## 🌐 Acesse o Painel Interativo (Celular, Tablet ou PC)

👉 **Cockpit Online (GitHub Pages):** **[https://osiriscaio.github.io/Skyrim_Xbox_Series_S_loadorder/](https://osiriscaio.github.io/Skyrim_Xbox_Series_S_loadorder/)**

- **Feito para usar no sofá pelo celular** enquanto ordena no controle do Xbox Series S (`360px` a `1920px`, botões `>= 44×44px`, salvamento automático resiliente por UUID no navegador e exportação/importação `.json`).
- **Dica Mobile (App de Tela Inicial):** No Safari (iPhone) ou Chrome (Android), abra o link acima e escolha **"Adicionar à Tela de Início"** para usá-lo em tela cheia como aplicativo de bordo.

---

## 🚀 Destaques Implementados na Versão `v2.5.0` (Edição Cinematográfica Mítica & Magos Grandiosos)

1. **Alívio Profundo de VRAM GDDR6 (`-3,90 GiB` em Disco: `7,16 GiB` / `15,00 GB` • `~7,84 GiB` Livres!):**
   - Arquitetura consolidada em **`#26 SRP Architecture & DLCs 1k512`** (`686,11 MB` BC7) + **`#21 Skytone - Myriad of Miscellanea - Performance`** (`74,79 MB`), substituindo os antigos `SRP 2K Part 1/2`, `Illustrious Whiterun 2K` e `Skyland Bits and Bobs`.
   - Interiores estabilizados sem *JK's Interiors* nem *Lux v7.1* pesados — substituídos pelo trio leve e cinematográfico **`#80 Window Shadows RT - Updated (Standalone)`** (`9,60 MB`, 147 feixes volumétricos reais pelas janelas) → **`#81 Luminosity Lighting Overhaul v 4.2`** (`240 KB`) → **`#82 RLO Interiors - No Light Source Changes`** (`90 KB`).
   - Armaduras unificadas em `#35 Simply Realistic Armors & Weapons` + `#36 New Legion 2k` + `#37 Unplayable Faction Armors 2k` (removidos `Sons of Skyrim 2k` e `Legacy of Ysgramor 2k` para estabilidade total em Whiterun e Jorrvaskr).
2. **Pacote "Magos Grandiosos" (`1K` VRAM-Safe):**
   - **`#08 Kittytails VFX AIO`** (`.esl` topo fixo), **`#15 Odin - Skyrim Magic Overhaul (SWF Edition)`**, **`#16 KittyTail Spells AiO`**, **`#17 Strange Runes Lite`**, **`#18 Praedy's Staves AiO 1k (Default Version)`** (`ESL`) e **`#38 Opulent Outfits 1K Mage Robe Overhaul`**.
3. **Grama Mais Viva de 2026 & Florestas de Proporções Míticas (`Zona 9`):**
   - **`#52 Wildlands Renewal - DCE Version (Grass Only)`** (`241,17 MB` • `ESL`, do criador de *Nature of the Wild Lands*) + **`#53 Wildlands Renewal - Green Tundra Patch`** (`4,1 KB` • `ESL`), revestindo também barrancos de terra pelados com trepadeiras 3D via `#25 High Quality Ivy Replacer 1k` — **sem** `Simple Performance INI Tweaks` (removido por forçar `iMinGrassSize=75` e cortar ~45% da densidade da grama!).
   - **`#57 Fabled Forests of Mythic Proportions 1K`** (`91,79 MB` • *BeanPVGaming*) + `#58 Alpine Forest of Whiterun Valley XB1`: florestas colossais estilo *Senhor dos Anéis* rodando lisas no Series S.
4. **Pacote Cinematográfico Completo (`~44 MB` somados • `0` Conflitos `WTHR` com `DAWN v2`):**
   - **`#10 Dialogue Interface ReShaped`** (`ESL`, preservando `#09 Nordic SkyHUD`), **`#49 360 Walk and Run Standalone`** (acima de **`#50 Verolevi Animations AiO`**, substituindo `GDB's The Revenge` para restaurar 100% da regeneração natural com animações *Goetia + Leviathan II + Vanargand*), **`#70 Picta Series - Improved Sky Meshes`**, **`#72 DVLaSS - Dynamic Volumetric Lighting and Sun Shadows`** (`ESL`), **`#73 Volumetric Mists- Mainland and Solstheim (Performance version)`** e **`#74 R.A.S.S. (Shaders and Effects)`**.
5. **Estabilidade & Utilitários de Controle (`#83`–`#87`):**
   - **`#83 Modern Brawl Bug Fix [XB1]`**, **`#84 [XB1] Insignificant Object Remover`**, **`#85 Debug Menu`**, **`#86 Cheat Room (XB1)`** e **`#87 Alternate Perspective - Alternate Start`**.

---

## 📊 Resumo Técnico do Manifesto `v2.5.0`

| Métrica | Valor Auditado |
| :--- | :--- |
| **Edição Compatível** | *Skyrim Special Edition Padrão* (1.6+ com *Fishing*, *Rare Curios*, *Saints & Seducers* e *Survival Mode*) |
| **Total de Creations (LLO2)** | **`87` mods** (`#01` no topo → `#87` no rodapé; `6` plugins `ESL` inclusos) |
| **Tamanho Binário Total (`.ckm`)** | **`7,16 GiB`** (`7,69 GB`) de **`15,00 GB`** |
| **Folga Livre (Regra do Espaço Duplo)** | **`~7,84 GiB` livres** (mais de `9×` o maior pacote individual de `859,31 MB` — download 1-clique ultra-folgado) |
| **Orçamento de Memória Unificada Series S** | **Estabilizado abaixo do teto físico de `~8,0 GB` GDDR6** em Whiterun, Jorrvaskr, Falkreath, interiores e `Cheat Teleport` |
| **Integridade `TES4/MAST` & `.swf`** | **`0` masters faltantes • `0` violações de ordem • `0` conflitos `.swf` no menu *Creations*** |

---

## 📂 Estrutura do Repositório

```text
├── index.html                                           # Cockpit Interativo V2.5.0 (GitHub Pages)
├── assets/
│   └── tailwindcss.min.js                               # Motor de estilos local (zero dependência externa)
├── data/
│   └── verified_v2_manifest.json                        # Manifesto binário canônico dos 87 mods (V2.5.0)
├── docs/
│   ├── load_order_fotorrealista_2026_xbox_series_s.md   # Blueprint LLO2 V2.5.0 + Guias Cinema, Upgrade & Cheat Room
│   └── planning/
│       ├── plano_impl_v1.md                             # Plano de implantação v2.1.0
│       ├── plano_impl_v2.md                             # Plano de estabilização de VRAM v2.2.0
│       ├── plano_impl_v3.md                             # Plano da arquitetura híbrida de armaduras v2.3.0
│       └── plano_impl_v4.md                             # Plano da edição Cinema Mítico & Magos v2.5.0
├── scripts/
│   └── validate_repo.js                                 # Suíte automatizada Gatekeeper (npm test)
├── API_REFERENCE.md                                     # Contratos JSON, LocalStorage por UUID e REST API v2
├── CHANGELOG.md                                         # Histórico de versões (v1.0.0 -> v2.5.0)
└── TESTING.md                                           # Evidências binárias, JS VM, VRAM e WCAG 2.2 AA
```

---

## 🛠️ Validação Local

```powershell
# Executa a bateria de integridade JS, manifesto 87/87, dependências TES4/MAST e segurança
npm test
```

Consulte também:
- 📖 [Blueprint Completo LLO2 V2.5.0 & Calibração Cinema 35mm](docs/load_order_fotorrealista_2026_xbox_series_s.md)
- 🔌 [Referência Técnica (`API_REFERENCE.md`)](API_REFERENCE.md)
- 🧪 [Relatório de Testes (`TESTING.md`)](TESTING.md)
