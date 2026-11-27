# Plano de Implantação `v2.5.0` — Edição Cinematográfica Mítica, Magos Grandiosos & Estabilidade VRAM `1K512`

## 1. Motivação Técnica & Validação Empírica no Console (Xbox Series S)
Após extensa validação empírica em jogo real no **Xbox Series S** (incluindo *Whiterun*, *Jorrvaskr*, *Falkreath*, combates de alta densidade e transições de célula), a release **`v2.5.0`** consolida simultaneamente quatro grandes saltos arquiteturais:

1. **Alívio Real de Memória Unificada GDDR6 (`-3,90 GiB` em SSD: de `11,06 GiB` → `7,16 GiB` / `15,00 GB`):**
   - Substituídos `SRP Architecture 2K Part 1 & 2` (`3,19 GiB`) + `Illustrious Whiterun v 4.0 (2k1k)` (`536,8 MB`) por **`#26 SRP Architecture & DLCs 1k512`** (`686,11 MB` BC7), preservando 100% da direção de arte *Skurkbro v4* em harmonia com `#27 SRP Dungeons 1k` e `#68 SRP LODs (Medium Resolution)`.
   - Substituído `Skyland Bits and Bobs` (`797,22 MB`) por **`#21 Skytone - Myriad of Miscellanea - Performance`** (`74,79 MB` • *TXTEC*).
   - Removidos `Sons of Skyrim (SWF) 2k` (`342,35 MB`) e `Legacy of Ysgramor (SWF) 2k` (`70,40 MB`, causador de crash de malha left-hand nos Companheiros em Jorrvaskr) — cobertos em `1K` histórico unificado por `#35 Simply Realistic Armors & Weapons`.
   - Substituídos `JK's Interiors AiO` + `Lux v 7.1` (e 6 patches associados) pelo trio leve e cinematográfico **`#80 Window Shadows RT - Updated (Standalone)`** (`9,60 MB`) → **`#81 Luminosity Lighting Overhaul v 4.2`** (`0,24 MB`) → **`#82 RLO Interiors - No Light Source Changes`** (`0,09 MB`), eliminando crashes de memória/portas em interiores mantendo feixes volumétricos reais pelas janelas.
2. **Pacote "Magos Grandiosos" (`1K` VRAM-Safe) & Combate Fluido `Verolevi`:**
   - Adicionados **`#08 Kittytails VFX AIO`** (`.esl` topo fixo), **`#15 Odin - Skyrim Magic Overhaul (SWF Edition)`**, **`#16 KittyTail Spells AiO`**, **`#17 Strange Runes Lite`**, **`#18 Praedy's Staves AiO 1k (Default Version)`** (`ESL`) e **`#38 Opulent Outfits 1K Mage Robe Overhaul`**.
   - Substituído `GDB's The Revenge` (`154,47 MB`, cujo módulo *ESCO* zerava regeneração de vida/estamina/magia) por **`#49 360 Walk and Run Standalone`** → **`#50 Verolevi Animations AiO`** (`7,40 MB` • *Goetia + Leviathan II + Vanargand*), somado a **`#83 Modern Brawl Bug Fix [XB1]`**, **`#84 [XB1] Insignificant Object Remover`** e **`#85 Debug Menu`**.
3. **Grama Viva 2026 & Floresta de Proporções Míticas (`Zona 9`):**
   - Substituído o trio `Skoglendi + Origins of Forest + Cathedral 3D Pine Grass` (e removido `Simple Performance INI Tweaks`, que forçava `iMinGrassSize=75` cortando ~45% da densidade da grama!) por **`#52 Wildlands Renewal - DCE Version (Grass Only)`** (`241,17 MB` • `ESL`, revestindo também barrancos de terra com heras 3D via `#25 High Quality Ivy Replacer 1k`) + **`#53 Wildlands Renewal - Green Tundra Patch`** (`4,1 KB` • `ESL`, casando com `#69 Green Tundra LOD`).
   - Evoluído `Fabled Forests Author's Choice 1k` para **`#57 Fabled Forests of Mythic Proportions 1K`** (`91,79 MB` • *BeanPVGaming*), entregando árvores de escala épica estilo *Senhor dos Anéis* mantendo o mesmo peso enxuto em VRAM.
4. **Pacote Cinematográfico (`~44 MB` somados, `0` conflitos `WTHR` com `DAWN v2`):**
   - Adicionados **`#10 Dialogue Interface ReShaped`** (`ESL`, compatível com `#09 Nordic SkyHUD`), **`#49 360 Walk and Run Standalone`** (acima de `#50 Verolevi`), **`#70 Picta Series - Improved Sky Meshes`** (acima de `#71 DAWN v2`), **`#72 DVLaSS - Dynamic Volumetric Lighting and Sun Shadows`** (`ESL`), **`#73 Volumetric Mists- Mainland and Solstheim (Performance version)`**, **`#74 R.A.S.S. (Shaders and Effects)`** e **`#80 Window Shadows RT - Updated (Standalone)`**.

## 2. Resultado da Auditoria Binária (`87` Creations • `0` Erros)
- **Total de Creations:** `87` (`#01` → `#87`, sendo `6` plugins `ESL` leves).
- **Tamanho Binário (`.ckm`):** **`7,16 GiB` (`7,69 GB`)** de **`15,00 GB`** (**`~7,84 GiB` livres** — mais de `9×` o maior arquivo individual de `859,31 MB`).
- **Integridade `TES4/MAST` e `.swf`:** `0` masters ausentes, `0` violações de ordem, `0` dependências pagas de *Anniversary Edition* e `0` arquivos `.swf` perigosos (`startmenu.swf` / `bethesdanetlogin.swf`).
