# PROJECT MEMORY — Skyrim Xbox Dual-Console Load Order (`v2.6.0`)

## Visão Geral do Projeto
Repositório autoral dedicado à engenharia, auditoria binária (`.ckm`/`.esp`/`.bsa`/`.ini`/`.swf`) e automação de um **Cockpit Dual-Console Mobile-First** para *Skyrim Special Edition Padrão* (Jogo Base + 4 Creations gratuitas do patch 1.6, zero dependência paga de *Anniversary Edition*), atendendo dois perfis de hardware:
1. **Xbox Series S / X (`15,00 GB` Cap • `~8,0 GB` GDDR6):** `87` Creations • `7,16 GiB` usados • `~7,84 GiB` livres (`data/verified_v2_manifest.json` + `docs/load_order_fotorrealista_2026_xbox_series_s.md`).
2. **Xbox One Fat / S (`5,00 GB` Cap • `~5,0 GB` DDR3 • CPU Jaguar `1.75 GHz`):** `61` Creations • `3,77 GiB` usados • `~1,23 GiB` livres (`data/verified_xb1_fat_manifest.json` + `docs/load_order_xbox_one_fat_5gb.md`).

- **Repositório Remoto:** `https://github.com/osiriscaio/Skyrim_Xbox_Series_S_loadorder`
- **Cockpit Publicado (GitHub Pages):** `https://osiriscaio.github.io/Skyrim_Xbox_Series_S_loadorder/`
- **Versão Atual:** `v2.6.0` (Modal Inicial de Seleção de Console + Seletor Dual-Console no Header + Aba 3 reformulada para Instalação Limpa do Zero + Blueprint Xbox One Fat 5 GB).

## Decisões Arquiteturais Consolidadas
1. **Proteção contra Lockout de Interface (`.swf`):** Zero mods alterando `startmenu.swf` ou `bethesdanetlogin.swf`. Ambos os consoles usam `#Nordic SkyHUD` + `#Dialogue Interface ReShaped` (`ESL`).
2. **Base Compartilhada Dual-Console (`~47` mods em comum):** USSEP, SWF, Realistic Equipment, Reforging to the Masses, Pacote Magos Grandiosos integral (`Kittytails VFX AIO .esl`, `Odin SWF`, `KittyTail Spells AiO`, `Strange Runes Lite`, `Praedy's Staves 1k ESL`, `Opulent Outfits 1K`), `SRP Architecture & DLCs 1k512`, `Skytone Myriad Performance`, `Simply Realistic Armors & Weapons`, `360 Walk and Run` → `Verolevi Animations AiO`, `VioLens`, `Picta Sky Meshes` → `DAWN v2` → `DVLaSS (ESL)` → `DAWN Waters`, `Window Shadows RT` → `Luminosity v 4.2` → `RLO Interiors`, `Modern Brawl Bug Fix`, `[XB1] Insignificant Object Remover`, `Debug Menu`, `Cheat Room` e `Alternate Perspective`.
3. **Adaptações Exclusivas para Xbox One Fat (`5,00 GB` DDR3-Safe):**
   - `A SMIM Against God` (`181,8 MB`), `SRP Dungeons 1k512`, `Tamrielic Textures 1K + Green Option`, `Skytone Cubemaps` (`0,86 MB`), `New Legion 1k`, `Unplayable Faction Armors 1k`, `Divine Embers HD`, `Bella Beauty` (sem `Pandorable 859 MB` nem `Fluffworks 2K`), `Skoglendi (Green Tundra)` + `Less Grass 60 Version` (`iMinGrassSize=60`), `Mari's Flora 1K`, `Happy Little Trees - Larger Trees` (contagem vanilla de árvores), `Spaghetti's AIO / Capitals and Towns / Trees in Cities` (`4,15 MB`, zero CTD em Whiterun/Windhelm) e `Lanterns of Skyrim SE` (`390 KB`).
4. **Proibição de Regressão na Grama do Series S:** Nunca incluir `Simple Performance INI Tweaks` no Series S (injeta `iMinGrassSize=75` reduzindo ~45% da densidade do `Wildlands Renewal DCE`).
5. **UX Dual-Console & Instalação do Zero (`v2.6.0`):**
   - Modal inicial (`#consoleSelectModal`) + seletor persistente no header (`series_s` Azul `#38bdf8` | `xb1_fat` Verde `#22c55e`), salvando `state.selectedConsole` e preservando marcações de mods por `bnetId`.
   - Aba 3 estruturada como roteiro linear de 4 passos ("Do Zero ao Jogo Pronto Hoje": Zerar 100% da Library → `Smart-Sync` do console ativo → Limpar Espaço Reservado & Download em Lote → Modo Offline + `Quit` + Hard Reset).
   - Nota de governança: `estudo_viabilidade_skyrim_2026_xbox_series_s.md` foi removido de `docs/` pelo autor e nunca deve ser recriado no repositório remoto.
