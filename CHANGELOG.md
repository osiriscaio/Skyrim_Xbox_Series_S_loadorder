# Changelog

Todas as mudanças relevantes deste projeto são documentadas neste arquivo, seguindo o padrão [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/) e [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [2.6.0] - 2026-11-27

### Adicionado
- **Arquitetura Dual-Console (`Xbox Series S / X` + `Xbox One Fat / S`):**
  - **Modal Inicial de Seleção de Videogame (`#consoleSelectModal`)** exibida no primeiro acesso e acessível a qualquer momento pelo botão *"Comparar Consoles"*.
  - **Seletor Persistente no Cabeçalho (`Series S 15 GB` | `Xbox One Fat 5 GB`)** que adapta instantaneamente a cor de destaque (`#38bdf8` vs. `#22c55e`), listas LLO2, teto de espaço, scripts `Smart-Sync`, avisos de instalação e calibração in-game — mantendo o progresso compartilhado por UUID (`bnetId`).
- **Load Order Dedicado & Auditado para Xbox One Fat / S (`data/verified_xb1_fat_manifest.json` + `docs/load_order_xbox_one_fat_5gb.md`):**
  - `61` Creations (`3,77 GiB` / `5,00 GB` • `~1,23 GiB` livres • `0` erros `TES4/MAST` • `0` AE pago • `0` `.swf` inseguro) preservando 100% da base medieval, Pacote Magos Grandiosos, `SRP 1k512`, `Verolevi + 360°`, `DAWN v2 + DVLaSS + Window Shadows RT + Luminosity + RLO`, com adaptações específicas para `~5 GB` RAM DDR3 e CPU Jaguar (`A SMIM Against God`, `SRP Dungeons 1k512`, `Tamrielic Textures 1K + Green Option`, `Skytone Cubemaps`, `New Legion 1k`, `Unplayable Faction Armors 1k`, `Divine Embers HD`, `Skoglendi + Less Grass 60 Version`, `Mari's Flora 1K`, `Happy Little Trees - Larger Trees`, `Spaghetti's AIO / Capitals and Towns / Trees in Cities` e `Lanterns of Skyrim SE`).
- **Botão `Copiar Lista Ordenada (.txt)`** na Aba 3 para exportação limpa em texto da ordem do console ativo.

### Alterado
- **Aba `3. Instalação do Zero / Sync` 100% Reformulada:** Substituído o card histórico de migração incremental `V2.3 → V2.5` por um roteiro linear em 4 etapas para recomeçar hoje do zero (1. Zerar 100% da `My Library` na Bethesda.net; 2. Rodar `Smart-Sync` adaptado ao console selecionado; 3. Limpar Espaço Reservado no Xbox e baixar em lote; 4. Montar em Modo Offline + `Quit` + Hard Reset), acompanhado de tabela comparativa entre Series S e Xbox One Fat.
- **Suíte Gatekeeper (`scripts/validate_repo.js`) & Workflow GitHub Pages:** Expandidos para auditar ambos os manifestos (`87/87` + `61/61`), testar alternância de console em `node:vm` e publicar todos os manifestos `.json` em `_site/data/`.

---

## [2.5.0] - 2026-11-27

### Adicionado
- **Pacote Cinematográfico (`~44 MB` somados • `0` conflitos `WTHR` com `DAWN v2`):**
  - `#10 Dialogue Interface ReShaped` (`60 KB` • `ESL`, mantendo `#09 Nordic SkyHUD`).
  - `#49 360 Walk and Run Standalone` (`750 KB`, posicionado acima de `#50 Verolevi Animations AiO`).
  - `#70 Picta Series - Improved Sky Meshes` (`980 KB`, 162 malhas de céu acima de `#71 DAWN v2`).
  - `#72 DVLaSS - Dynamic Volumetric Lighting and Sun Shadows` (`5,16 MB` • `ESL`).
  - `#73 Volumetric Mists- Mainland and Solstheim (Performance version)` (`1,97 MB`).
  - `#74 R.A.S.S. (Shaders and Effects)` (`25,54 MB`, v3.2 calibrada com `DAWN v2`).
  - `#80 Window Shadows RT - Updated (Standalone)` (`9,60 MB`, 147 feixes volumétricos de janela acima de `#81 Luminosity` → `#82 RLO Interiors`).
- **Pacote "Magos Grandiosos" (`1K` VRAM-Safe):**
  - `#08 Kittytails VFX AIO` (`2,79 MB` • `.esl` topo fixo), `#15 Odin - Skyrim Magic Overhaul (SWF Edition)` (`33,90 MB`), `#16 KittyTail Spells AiO` (`55,00 MB`), `#17 Strange Runes Lite` (`22,79 MB`), `#18 Praedy's Staves AiO 1k (Default Version)` (`64,59 MB` • `ESL`) e `#38 Opulent Outfits 1K Mage Robe Overhaul` (`101,87 MB`).
- **Grama Viva 2026 & Florestas Míticas (`Zona 9`):**
  - `#52 Wildlands Renewal - DCE Version (Grass Only)` (`241,17 MB` • `ESL`, revestindo barrancos com trepadeiras 3D via `#25 High Quality Ivy Replacer 1k`) + `#53 Wildlands Renewal - Green Tundra Patch` (`4,1 KB` • `ESL`).
  - `#57 Fabled Forests of Mythic Proportions 1K` (`91,79 MB` • *BeanPVGaming*) em substituição à variante *Author's Choice 1k*.
- **Estabilidade, Duelos & Utilitários de Controle:**
  - `#83 Modern Brawl Bug Fix [XB1]`, `#84 [XB1] Insignificant Object Remover` e `#85 Debug Menu`.
- **Calibração In-Game "Cinema 35mm / Over-the-Shoulder"** no Cockpit (`Busty Skeevers` `Side +25` + `Adaptive ON` + `DOF 0.20`, `DAWN v2`, `Display Enhancements`, `R.A.S.S.` e `VioLens Player Killmove Immunity = ON`).

### Alterado
- **Consolidação VRAM-Safe `1K512` (`87` Mods • `7,16 GiB` / `15,00 GB` • `~7,84 GiB` livres — economia líquida de `-3,90 GiB` vs. `v2.3.1`):**
  - Substituídos `SRP Architecture 2K Part 1 & 2` (`3,19 GiB`) + `Illustrious Whiterun 2K` (`536,8 MB`) por `#26 SRP Architecture & DLCs 1k512` (`686,11 MB`).
  - Substituído `Skyland Bits and Bobs` (`797,2 MB`) por `#21 Skytone - Myriad of Miscellanea - Performance` (`74,79 MB`).
  - Substituído `GDB's The Revenge` (`154,5 MB`, que zerava regeneração de atributos via *ESCO*) por `#50 Verolevi Animations AiO` (`7,40 MB`).
  - Substituídos `JK's Interiors AiO`, `Lux v 7.1` e seus 6 patches pelo trio leve `#80 Window Shadows RT` → `#81 Luminosity Lighting Overhaul v 4.2` → `#82 RLO Interiors - No Light Source Changes`.
  - Substituído o trio `Skoglendi + Origins of Forest + Cathedral 3D Pine Grass` por `Wildlands Renewal - DCE + Green Tundra Patch`.

### Removido
- Removidos `Sons of Skyrim (SWF) 2k` (`342,4 MB`) e `Legacy of Ysgramor (SWF) 2k` (`70,4 MB`, crash de malha left-hand em Jorrvaskr) — cobertos em `1K` por `#35 Simply Realistic Armors & Weapons`.
- Removido preventivamente `Simple Performance INI Tweaks` (forçava `iMinGrassSize=75` reduzindo em ~45% a densidade da grama).

---

## [2.3.1] - 2026-11-17

### Corrigido
- **Ordem Binária de Interiores (`#60 JK's Interiors AiO JK's Skyrim AIO Patch`):** Reposicionado de `#80` para `#60` (logo abaixo de `#58 JK's Interiors AiO` e `#59 JK's Skyrim`), impedindo que seus registros `CELL` (`5`), `WRLD` (`4`) e `NAVM` (`1`) sobrescrevessem `#77 Lux v 7.1` e `#80 Jk's Interiors AiO - Lux Patch` (`44 CELL`, `4319 REFR`).
- **Protocolo Anti-Embaralhamento em Modo Offline & `Quit` Obrigatório:** Atualizado o checklist para ordenar mods com o Xbox em *Modo Offline* (evitando o bug de *Auto-Reshuffle* do botão *Save Load Order to Bethesda.net*) e encerrar (`Quit`) o Skyrim antes de clicar em *New Game* / *Load Game* (evitando corrupção de grafos Havok `GDB`/`XP32` em *hot-reload*).

---

## [2.3.0] - 2026-11-17

### Alterado
- **Arquitetura Híbrida de Armaduras e Armas — Caminho B (`82` Mods • `11,06 GiB` / `15,00 GB` • `~3,94 GiB` livres):**
  - Substituídos `Just Shields (on Back) - SE Edition` (`2,20 MB`), `Believable weapons` (`33,57 MB`), `(Updated) Xavbio Retextures AiO (No CC)` (`671,89 MB`) e `Vanilla Armor Replacer | By NordwarUA` (`467,71 MB`) por **`#32 Simply Realistic Armors & Weapons`** (`4f64358b-a5df-4790-bac1-4ac33cf114da` • `legacyId: 4313632` • `676,68 MB` por *BraccaMykar79*), posicionado imediatamente abaixo de `#31 Optimized Quality CubeMaps` e acima de `#33 New Legion 2k (SWF)` e `#34 Sons of Skyrim (SWF) 2k`.
  - Unifica 100% da direção de arte medieval histórica até o fim de jogo (*Orcish, Elven, Glass, Daedric Noble, Dragonbone/Dragonscale, Stalhrim* + armas *Billyro*), restaura a consistência das miniaturas 3D no menu de inventário (`_go.nif`) e reduz o peso total em mais **`~499 MB`** mantendo os guardas e facções em `2K`.
- **Manifesto Canônico Version-Agnostic (`data/verified_v2_manifest.json`) & Persistência por UUID:**
  - Renomeado o manifesto binário para `data/verified_v2_manifest.json` e migrada a chave interna de `state.mods` no `localStorage` para `bnetId` (UUID) com fallback retrocompatível por `id`.

### Adicionado
- **Card de Upgrade Cirúrgico V2.3 (Mobile 1-Toque & Desktop Console API):** 5 botões mobile diretos na aba *3. Ajuste / Sync V2.3* + script REST API v2 para realizar a transição V2.2 → V2.3 sem limpar os `15 GB`.

---

## [2.2.0] - 2026-11-17

### Corrigido
- **Crash de Memória Unificada (`8,0 GB` GDDR6) na Floresta de Whiterun (`~2,3 GB` de VRAM Ativa Economizados):**
  - Substituído `#59 [XB1] Nature Of The Wild Lands 2.31` (`396,15 MB`, árvores de `~20.000` polígonos e cascas `2K` sem compressão BC7 que excediam o teto físico de `~8,0 GB` do Xbox Series S ao multiplicar centenas de árvores com `#59 Alpine Forest of Whiterun Valley`) por **`#58 Fabled Forests Author's Choice 1k`** (`89eaa99c-9dc5-4dcc-8c4f-b73ea19b567d` • `91,79 MB`), que preserva os posicionamentos densos de floresta fechada (*NotWL + Ulvenwald*) usando malhas 3D leves *Happy Little Trees* (`~2.500` polígonos) e LODs embutidos.
  - Substituído `#16 Static Mesh Improvement Mod SE XB1` (`907,54 MB` BC3 legado de 2016) por **`#15 Super Smim'd 1k`** (`87294b6e-6e9d-410c-91ed-6bb9fccac15e` • `502,65 MB` BC7 moderno + ponte/treliças 3D de Whiterun).
  - Substituído `#17 LucidAPs' High Poly Project` (`348,56 MB` `2K`) por **`#16 LucidAPs' High Poly Project (v5.x) - 1K (with Fixes)`** (`48f7c830-d51d-4e34-910f-80a9166cbcce` • `142,54 MB` BC7, mesmas malhas 3D com `-75%` de VRAM).
- **Crash ao Conjurar `Cheat Teleport` (3 Causas Combinadas Eliminadas):**
  - Liberação do headroom de VRAM na transição `MoveTo()` para os `427` objetos 3D (`REFR`) e `54` cofres (`CONT`) de `Cheat Room.esp`.
  - **Ordem Nemesis Estrita (`#48`–`#50`):** Movido `Comprehensive First Person Animation Overhaul - CFPAO` para `#48`, colando `#49 XP32 Maximum Skeleton Special Extended Plus` diretamente em `#50 GDB's The Revenge` conforme exigência do autor.
  - **Isolamento de `FormID` (`#84`):** Movido `Cheat Room (XB1)` de `#14` para `#84` (logo acima de `#85 Alternate Perspective`), evitando deslocamento de slots hexadecimais acima dele, documentando o protocolo obrigatório de **Hard Reset ("Reiniciar Console") + `New Game`**.

### Adicionado
- **Hotfix Cirúrgico V2.2 (Mobile 1-Toque & Desktop Console API):** 6 botões mobile diretos na aba *3. Hotfix Anti-Crash V2.2* + script REST API v2 para substituir apenas os 3 pacotes sem apagar os `15 GB` do console, elevando a folga livre para **`3,46 GiB`** (`11,54 GiB` / `15,00 GB`).

---

## [2.1.1] - 2026-11-16

### Alterado
- **Sincronização do Gatekeeper de CI (`scripts/validate_repo.js`) & Disparo do GitHub Pages:** Atualizada a lista de arquivos auditados no `npm test` para refletir a remoção do estudo preliminar em `docs/` e acionar o deploy contínuo em `https://osiriscaio.github.io/Skyrim_Xbox_Series_S_loadorder/`.

---

## [2.1.0] - 2026-11-16

### Adicionado
- **Publicação Oficial via GitHub Pages (`index.html` + `.github/workflows/pages.yml`):** Cockpit interativo autossuficiente com `assets/tailwindcss.min.js` local (zero dependências externas de terceiros), metadados mobile PWA (`theme-color`, ícone vetorial) e pipeline automatizado de validação + publicação.
- **`#14 Cheat Room (XB1)` (`39c6a829-bfca-4af7-9588-3745e23d6e9c` • `1,25 MB`):** Sala utilitária segura via magia `Cheat Teleport` para inspeção de armaduras comuns, ajuste de XP/Skills/Perks e reset de inventário de seguidores.
- **Hotfix Cirúrgico In-Place (Mobile 1-Toque & Desktop Console API):** Card dedicado na aba *Ajuste / Hotfix V2.1* com 4 botões diretos para celular (sem necessidade de PC/`F12`) e script REST API v2 de ~3 segundos para atualizar apenas 2 mods sem limpar o *Reserved Space* nem reordenar os outros 83 itens.
- **Suíte Automatizada Gatekeeper (`scripts/validate_repo.js` / `npm test`):** Validação local e em CI da sintaxe JavaScript (`node:vm`), integridade de dependências `TES4/MAST`, orçamento binário (`12,44 GiB / 15,00 GB`) e auditoria anti-vazamento de dados locais.

### Corrigido
- **Renderização de Armaduras Comuns em `2K` (`#36 Vanilla Armor Replacer | By NordwarUA` • `467,71 MB`):** Substituído o par antigo `#35 2K Realistic Armors` + `#36 Vanilla Armor Replacer - No overlap` (cujo BSA recortado deixava `128` ponteiros `.nif` órfãos no `.esp` — tornando o Capacete de Ferro invisível — e omitia `textures\armor_replacer\iron\bootsiron.dds`, corrompendo a cor das Botas de Aço da Lydia) pelo pacote integral `9d94d88d-0275-45c0-8083-ecede3c8cbf1` (`822` arquivos BSA auditados, `0` ausentes).
- **Responsividade Mobile-First & Acessibilidade WCAG 2.2 AA (`360px` / `390px`):**
  - Removido o `sticky` do cabeçalho completo que ocupava ~85% da altura útil em telas verticais; agora apenas a barra compacta de 4 abas (`grid 2×2` visível sem corte lateral) permanece fixa no topo.
  - Redimensionados todos os `435` controles interativos para mínimo de `44×44px` no celular (WCAG 2.5.8), com campos de busca em `16px` (anti-zoom iOS Safari).
  - Substituído `window.open()` síncrono por links `<a target="_blank">` nativos com marcação assíncrona e implementado fallback triplo de área de transferência (`navigator.clipboard` → `execCommand('copy')` → modal selecionável).
  - Unificado o agrupamento visual da *Zona 2* (`#10` a `#14`).

---

## [2.0.0] - 2026-11-16

### Adicionado
- **Edição "PC-Ultra Medieval Grandioso (`2K + 3D`)" (`85` Mods • `12,34 GiB`):** Salto gráfico para o teto de `15 GB` do Xbox Series S com *SMIM Full PC* (`907,5 MB`), *High Poly Project Full* (`348,6 MB`), *FYX AIO 3D*, *Nordic Stonewalls 2K*, *SRP Architecture 2K Parte 1 & 2* (`3,19 GB`), *Illustrious Whiterun v4.0 2K Complex Material*, *Skyking Fantasia Landscapes*, *Nature of the Wild Lands 2.31*, *Alpine Forest of Whiterun Valley*, *Skoglendi Green Tundra* (100% denso), *Origins of Forest 3D*, *Fortified Whiterun*, *Capital Whiterun Expansion*, *The Great Cities Bundle*, suíte *NordWarUA 2K*, *Pandorable Mega Pack*, *Fluffworks 2K* e *DAWN v2*.
- **Script `Smart-Sync V2` via REST API v2:** Automação de console para poda automática da lista V1 e inscrição verificada dos 85 pacotes V2 na `creations.bethesda.net`.

---

## [1.0.0] - 2026-11-15

### Adicionado
- **Estudo de Viabilidade Arquitetural (`15 GB` Edition)** e primeira versão econômica da Load Order (`56` Mods • `5,97 GiB`), com resolução de travamento de menus `.swf` via `#10 Nordic SkyHUD` e patch `#53 Lux - Free Creation Club Content Patch`.
