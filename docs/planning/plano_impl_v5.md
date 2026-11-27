# Plano de Implantação `v2.6.0` — Cockpit Dual-Console (`Xbox Series S` + `Xbox One Fat`) & Instalação Limpa do Zero

## 1. Motivação de Produto & Engenharia
1. **Fluxo de Instalação Limpa do Zero (`Aba 3 — Instalação do Zero / Sync`):**
   - Com o Load Order estabilizado e homologado no console, a antiga aba de "Upgrade Cirúrgico `V2.3 → V2.5`" foi substituída por um roteiro linear de 4 passos pensado para quem quer **recomeçar hoje do zero**: (1) zerar `100%` da `My Library` na Bethesda.net; (2) inscrever automaticamente toda a lista do console escolhido via `Smart-Sync`; (3) limpar o *Espaço Reservado* no Xbox e baixar em lote; (4) montar o Load Order em **Modo Offline + `Quit` + Hard Reset** (+ botão de cópia da lista ordenada `.txt`).
2. **Inclusão de Jogadores no Xbox One Fat / S (`5,00 GB` Cap • `~5,0 GB` DDR3 • CPU Jaguar `1.75 GHz`):**
   - Criada uma edição dedicada de **`61` Creations (`3,77 GiB` / `5,00 GB` • `~1,23 GiB` livres)** com a **mesma mentalidade, base medieval, Pacote Magos Grandiosos e atmosfera cinematográfica (`DAWN v2 + DVLaSS + Window Shadows RT + Luminosity + RLO`)**, substituindo apenas os gargalos físicos de memória/draw calls do hardware de 2013:
     - `Super Smim'd 1k + HPP 1K + FYX + Stonewalls 2K` → **`A SMIM Against God`** (`181,82 MB`) + **`Skytone Myriad Performance`** (`74,79 MB`)
     - `SRP Dungeons 1k + Skyking Fantasia Landscapes` → **`SRP Dungeons 1k512`** (`321,62 MB`) + **`Tamrielic Textures 1K + Green Option`** (`211,19 MB`)
     - `Optimized CubeMaps (100 MB)` + `New Legion 2k` + `Unplayable Factions 2k` + `Fluffworks 2K` + `Pandorable (859 MB)` → **`Skytone Cubemaps`** (`0,86 MB`) + **`New Legion 1k`** + **`Unplayable Factions 1k`** + **`Divergence Beasts 1K`** + **`Bella Beauty`** (`107 MB`)
     - `Wildlands Renewal DCE + Fabled Forests Mythic + Alpine Whiterun + Cathedral/Draco 2K` → **`Skoglendi (Green Tundra)` + `Less Grass 60 Version`** (`iMinGrassSize=60`) + **`Mari's Flora 1K`** + **`Happy Little Trees - Larger Trees`** (contagem vanilla de árvores = `30 FPS` estáveis!)
     - `Fortified + Capital Whiterun + Great Cities + JK's Skyrim + Lux Via/Orbis + Embers XD + R.A.S.S.` → **`Spaghetti's AIO / Capitals and Towns of Skyrim / Trees in Cities`** (`4,15 MB`, `0` CTD em Whiterun/Windhelm!) + **`Lanterns of Skyrim SE`** (`390 KB`) + **`Divine Embers HD`** (`23,17 MB`).
3. **UX Dual-Console em Toda a Página:**
   - **Modal Inicial de Seleção de Console** no primeiro acesso + **Seletor Persistente no Cabeçalho (`Series S 15 GB` | `Xbox One Fat 5 GB`)**, trocando cor de destaque (Azul `#38bdf8` vs. Verde `#22c55e`), listas, barra de espaço, scripts `Smart-Sync` e calibração in-game em 1 toque, mantendo o progresso compartilhado por UUID (`bnetId`).

## 2. Resultado da Auditoria Binária Dual-Console (`0` Erros)
- **Xbox Series S / X:** `87` mods • `7,16 GiB / 15,00 GB` • `~7,84 GiB` livres (`> 9×` maior arquivo de `859,31 MB`) • `0` erros `TES4/MAST`.
- **Xbox One Fat / S:** `61` mods • `3,77 GiB / 5,00 GB` • `~1,23 GiB` livres (`> 1,8×` maior arquivo de `686,11 MB`) • `0` erros `TES4/MAST`, `0` dependências AE pagas, `0` `.swf` perigosos.
