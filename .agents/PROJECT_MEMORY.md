# PROJECT MEMORY — Skyrim Xbox Series S Load Order (`v2.5.0`)

## Visão Geral do Projeto
Repositório autoral dedicado à engenharia, auditoria binária (`.ckm`/`.esp`/`.bsa`/`.ini`/`.swf`) e automação do **Load Order LLO2 V2.5.0 ("Edição Cinematográfica Mítica, Magos Grandiosos & VRAM-Safe")** para *Skyrim Special Edition Padrão* (Jogo Base + 4 Creations gratuitas do patch 1.6, zero dependência paga de *Anniversary Edition*) no **Xbox Series S**, calibrado simultaneamente para os **15,00 GB** de *Reserved Space* em SSD e para o teto físico de **`~8,0 GB` de memória unificada GDDR6 (RAM + VRAM)**.

- **Repositório Remoto:** `https://github.com/osiriscaio/Skyrim_Xbox_Series_S_loadorder`
- **Cockpit Publicado (GitHub Pages):** `https://osiriscaio.github.io/Skyrim_Xbox_Series_S_loadorder/`
- **Versão Atual:** `v2.5.0` (`87` Creations verificadas • `7,16 GiB` / `15,00 GB` • `~7,84 GiB` livres — economia líquida de `-3,90 GiB` sobre `v2.3.1` com salto visual cinematográfico e estabilidade empírica comprovada no console)

## Decisões Arquiteturais Consolidadas
1. **Proteção contra Lockout de Interface (`.swf`):** Mods de UI contendo `startmenu.swf` ou `bethesdanetlogin.swf` bloqueiam o menu *Creations* pós-dezembro/2023. Mantemos `#09 Nordic SkyHUD` (`hudmenu.swf`) pareado com `#10 Dialogue Interface ReShaped` (`ESL`, apenas `dialoguemenu.swf`).
2. **Estabilização de VRAM `8,0 GB` GDDR6 (`1K512` + Sem `JK's Interiors` / `Lux v7.1`):**
   - Arquitetura & Clutter em `#19 Super Smim'd 1k`, `#20 LucidAPs' HPP 1K`, `#21 Skytone - Myriad of Miscellanea - Performance` (`74,79 MB`) e `#26 SRP Architecture & DLCs 1k512` (`686,11 MB`), alinhados a `#27 SRP Dungeons 1k` e `#68 SRP LODs (Medium Resolution)`.
   - Interiores em `#80 Window Shadows RT - Updated (Standalone)` (147 feixes volumétricos) → `#81 Luminosity Lighting Overhaul v 4.2` → `#82 RLO Interiors - No Light Source Changes` (mantendo apenas `Lux Via` e `Lux Orbis` para exteriores).
   - Armaduras unificadas em `#35 Simply Realistic Armors & Weapons` + `#36 New Legion 2k` + `#37 Unplayable Faction Armors 2k` (sem `Sons of Skyrim 2k` nem `Legacy of Ysgramor 2k`).
3. **Pacote "Magos Grandiosos" (`1K`) & Combate `Verolevi` + `360°`:**
   - `#08 Kittytails VFX AIO` (`.esl` topo fixo), `#15 Odin (SWF)`, `#16 KittyTail Spells AiO`, `#17 Strange Runes Lite`, `#18 Praedy's Staves AiO 1k (ESL)` e `#38 Opulent Outfits 1K Mage Robe Overhaul`.
   - `#49 360 Walk and Run Standalone` obrigatoriamente acima de `#50 Verolevi Animations AiO` (substituiu `GDB's The Revenge`, cujo *ESCO* zerava regeneração de atributos).
4. **Grama Viva 2026 & Florestas Míticas (`Zona 9`):**
   - `#52 Wildlands Renewal - DCE Version (Grass Only)` (`ESL`, utiliza heras 3D do `#25 High Quality Ivy Replacer 1k` nos barrancos) → `#53 Wildlands Renewal - Green Tundra Patch` (`ESL`) → `#54 Landscape Fixes For Grass Mods` → `#57 Fabled Forests of Mythic Proportions 1K` (`91,79 MB`) → `#58 Alpine Forest of Whiterun Valley`.
   - **Proibido incluir `Simple Performance INI Tweaks`** no rodapé (injeta `iMinGrassSize=75` reduzindo ~45% da densidade da grama); manter apenas `#84 [XB1] Insignificant Object Remover`.
5. **Pacote Cinematográfico & Utilitários de Controle (`Zonas 11–12`):**
   - `#70 Picta Series - Improved Sky Meshes` → `#71 DAWN v2` → `#72 DVLaSS` (`ESL`, `0 WTHR`) → `#73 Volumetric Mists (Performance)` (`0 WTHR`) → `#74 R.A.S.S.` (`v3.2`).
   - Rodapé estável com `#83 Modern Brawl Bug Fix [XB1]`, `#84 [XB1] Insignificant Object Remover`, `#85 Debug Menu`, `#86 Cheat Room (XB1)` e `#87 Alternate Perspective - Alternate Start`.
6. **Arquitetura Mobile-First, Persistência por UUID & Protocolo Modo Offline:**
   - Runtime CSS (`assets/tailwindcss.min.js`) servido localmente no GitHub Pages (nota: `estudo_viabilidade_skyrim_2026_xbox_series_s.md` foi removido de `docs/` no repositório remoto pelo autor e nunca deve ser recriado lá).
   - Progresso no `localStorage` indexado por `bnetId` (UUID) com fallback retrocompatível.
   - Ordenação no console sempre em **Modo Offline + `Quit` + Hard Reset**.
