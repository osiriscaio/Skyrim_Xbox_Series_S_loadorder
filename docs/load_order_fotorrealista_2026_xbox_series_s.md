# Blueprint Definitivo V2.5.0: Skyrim SE "Cinema Mítico, Magos Grandiosos & VRAM-Safe" no Xbox Series S (`7,16 GiB` / `15,00 GB`)

**Edição Alvo:** *Skyrim Special Edition Padrão* (Jogo Base + 4 Creations gratuitas nativas do patch 1.6: *Fishing*, *Rare Curios*, *Saints & Seducers*, *Survival Mode* — **zero dependência do upgrade pago Anniversary Edition**).  
**Direção de Arte V2.5.0:** Fantasia Medieval Cinematográfica em Escala Mítica (*Senhor dos Anéis* + *The Witcher 3*) com **Pacote Magos Grandiosos**, **Grama Silvestre 2026 (`Wildlands Renewal DCE + Green Tundra`)**, **Florestas Míticas (`Fabled Forests Mythic 1K`)** e **Iluminação Volumétrica (`DAWN v2 + DVLaSS + Volumetric Mists + Window Shadows RT + Luminosity + RLO`)**, **calibrada empiricamente no Xbox Series S** abaixo do teto físico de `~8,0 GB` GDDR6 (`7,16 GiB` em disco, `~7,84 GiB` livres!).

👉 **Cockpit Interativo Mobile-First (GitHub Pages):** [https://osiriscaio.github.io/Skyrim_Xbox_Series_S_loadorder/](https://osiriscaio.github.io/Skyrim_Xbox_Series_S_loadorder/)

---

## 1. Salto Arquitetural (`V2.3.1` → `V2.5.0`)

| Pilar | Lista V2.3.1 (`11,06 GiB` • `82` Mods) | Lista V2.5.0 Cinema Mítico (`7,16 GiB` • `87` Mods) | Ganho Prático na Tela & Estabilidade |
| :--- | :--- | :--- | :--- |
| **Arquitetura & Clutter (`VRAM-Safe`)** | `SRP 2K Part 1/2` + `Illustrious 2K` + `Skyland Bits & Bobs` (`4,52 GiB`). | **`#26 SRP Architecture & DLCs 1k512`** (`686 MB`) + **`#21 Skytone Myriad Performance`** (`74,8 MB`) + `Super Smim'd 1k` + `HPP 1K` + `FYX 3D`. | **Economia de `-3,76 GiB` de pressão de textura** mantendo relevo *Skurkbro v4* + estabilidade total em Whiterun e cidades fortificadas! |
| **Magia & Imersão Arcana** | Magia vanilla. | **`#08 Kittytails VFX AIO` (`.esl`)** + **`#15 Odin (SWF)`** + **`#16 KittyTail Spells AiO`** + **`#17 Strange Runes Lite`** + **`#18 Praedy's Staves 1k`** + **`#38 Opulent Outfits 1K`**. | Feitiços cinematográficos, runas luminosas nas mãos, cajados 3D e vestes de mago em `1K` puro VRAM-safe. |
| **Combate & Câmera 360°** | `GDB's The Revenge` (`154,5 MB` — *ESCO* zerava regeneração). | **`#49 360 Walk and Run Standalone`** → **`#50 Verolevi Animations AiO`** (`7,4 MB` — *Goetia + Leviathan II + Vanargand*) + `VioLens`. | Regeneração natural restaurada, animações modernas fluidas e caminhada 360° voltada para a câmera. |
| **Grama Viva & Floresta Mítica** | `Skoglendi` + `Origins of Forest` + `Cathedral Pine Grass` + `Fabled Author's Choice 1k`. | **`#52 Wildlands Renewal - DCE Version (Grass Only)`** + **`#53 Green Tundra Patch`** (com heras 3D nos barrancos via `#25 High Quality Ivy`) + **`#57 Fabled Forests of Mythic Proportions 1K`**. | Grama silvestre mais viva de 2026 (sem corte `iMinGrassSize=75`!) + florestas colossais de proporções míticas rodando lisas! |
| **Cinema, Clima & Luz Interna** | `DAWN v2` + `JK's Interiors` + `Lux v 7.1` (pesado em interiores). | **`#10 Dialogue ReShaped`** + **`#70 Picta Sky Meshes`** + **`#71 DAWN v2`** + **`#72 DVLaSS`** + **`#73 Volumetric Mists`** + **`#74 R.A.S.S.`** + **`#80 Window Shadows RT`** → **`#81 Luminosity v 4.2`** → **`#82 RLO Interiors`**. | Feixes reais de sol pelas janelas, raios solares sem atravessar montanhas, névoa de vales e gotas/neve na armadura com fração da VRAM! |

---

## 2. Orçamento Binário Auditado (`87 Creations` • Zero Missing Masters • Zero AE Pago)

- **Espaço Total Medido nos Binários `.ckm`:** **`7,16 GiB` (`7,69 GB`)** de **`15,00 GB`** disponíveis.
- **Folga Livre p/ Regra do Espaço Duplo:** **`~7,84 GiB` livres** — mais de **9×** o maior arquivo individual (*Pandorable Mega Pack*, `859,31 MB`), permitindo download 1-clique em lote sem risco de erro de espaço.
- **Validação Binária `TES4/MAST`, `.ini` e `.swf`:** Todos os 87 pacotes auditados com **`0` masters ausentes**, **`0` violações de ordem**, **`0` conflitos `WTHR` com `DAWN v2`** e **`0` arquivos `startmenu.swf`/`bethesdanetlogin.swf`**.

---

## 3. A Lista Completa Ordenada V2.5.0 — Logical Load Order (`#01` → `#87`)

> [!WARNING]
> **Ordem Estrita no Controle:** Na tela *Creations -> Load Order (`Y`)*, o **`#01` fica no topo** e o **`#87` fica no rodapé**. Todos os títulos abaixo são idênticos aos nomes oficiais da `creations.bethesda.net`.

### ZONA 1 — Master Files, Arsenal Base & VFX Mágico (Topo Fixo: `#01` → `#08`)
1. **Unofficial Skyrim Special Edition Patch [USSEP]** (`288,54 MB` • *Arthmoor*)
2. **Simple Workaround Framework** (`2,14 MB` • *aWildTommas*)
3. **Realistic Equipment - SE Edition** (`11,46 MB` • *aWildTommas*)
4. **Reforging to the Masses (Weapon Expansion) - SWF Edition** (`51,88 MB` • *aWildTommas*)
5. **Lux Resources v 2.2 (17102025)** (`169,86 MB` • *FatalIllusion*)
6. **Lux Via v 2.2 - Master File** (`45,88 MB` • *FatalIllusion*)
7. **Lux Orbis v 4.5 - Master File** (`164 KB` • *FatalIllusion*)
8. **Kittytails VFX AIO** (`2,79 MB` • *NaughtyMolly* • `.esl` auto-posicionado no topo)

### ZONA 2 — HUD Segura, Diálogo Cinema, Câmera & Pós-Processamento ENB (`#09` → `#13`)
9. **Nordic SkyHUD** (`481 KB` • *Devilsplay77*) — HUD minimalista nórdica pura (100% segura com *Creations*).
10. **Dialogue Interface ReShaped** (`63 KB` • *WizarddAF* • `ESL`) — Diálogos cinematográficos minimalistas no canto da tela.
11. **Kontrol - Updated** (`4 KB` • *TommasPatches*)
12. **DMH Busty Skeevers** (`294 KB` • *daddymchugenuts*)
13. **Display Enhancements (XB1)** (`710 KB` • *Bradenm1*)

### ZONA 3 — Áudio Acústico Next-Gen & Pacote Magos Grandiosos (`#14` → `#18`)
14. **Audio SFX Overhaul** (`129,82 MB` • *clofas1*)
15. **Odin - Skyrim Magic Overhaul (SWF Edition)** (`33,90 MB` • *Snipey360*)
16. **KittyTail Spells AiO** (`55,00 MB` • *CegoPorts*)
17. **Strange Runes Lite** (`22,79 MB` • *Basspainter*)
18. **Praedy's Staves AiO 1k (Default Version)** (`64,59 MB` • *FatalIllusion* • `ESL`)

### ZONA 4 — Geometria 3D Anti-Chapada & Clutter VRAM-Safe (`#19` → `#25`)
19. **Super Smim'd 1k** (`502,65 MB` • *BraccaMykar79*)
20. **LucidAPs' High Poly Project (v5.x) - 1K (with Fixes)** (`142,54 MB` • *PeaceoftheWorld*)
21. **Skytone - Myriad of Miscellanea - Performance** (`74,79 MB` • *TXTEC*)
22. **FYX AIO - Mesh Improvements** (`27,05 MB` • *Skyfall515*)
23. **Nordic Stonewalls Terraces (Style1, Nordic)- 2K** (`16,86 MB` • *FatalIllusion*)
24. **Nordic Farmhouse Stonewall - 2k1k** (`4,48 MB` • *GroovyKick24*)
25. **High Quality Ivy Replacer 1k - Variation 1** (`9,81 MB` • *GroovyKick24*) — **Obrigatório acima da Zona 9** (fornece heras 3D para muralhas e para os barrancos do `#52 Wildlands Renewal DCE`!).

### ZONA 5 — Arquitetura Medieval `1K512` VRAM-Safe & Terreno Vibrante (`#26` → `#33`)
26. **SRP Architecture & DLCs 1k512** (`686,11 MB` • *BraccaMykar79*)
27. **SRP Dungeons 1k** (`476,49 MB` • *BraccaMykar79*)
28. **Whiterun Doors and Gate 2K by todor0v** (`28,79 MB` • *JarlBallin89*)
29. **Skyking Fantasia Landscapes** (`525,27 MB` • *Skyking2020*)
30. **ERM - Enhanced Rocks and Mountains** (`13,11 MB` • *FM07*)
31. **Blended Roads Redone** (`21,80 MB` • *StoneSpiralGaming*)
32. **Hyperborean Snow** (`20,05 MB` • *StoneSpiralGaming*)
33. **Simplicity of Snow** (`19,73 MB` • *WillOhTheWisp*)

### ZONA 6 — Armaduras Medievais, Vestes de Mago `1K`, Pelagem 3D & Fogo (`#34` → `#42`)
34. **Optimized Quality CubeMaps - HD Cube Maps** (`100,49 MB` • *RetiredAuthor*)
35. **Simply Realistic Armors & Weapons** (`676,68 MB` • *BraccaMykar79*)
36. **New Legion 2k (SWF)** (`111,68 MB` • *Snipey360_NordwarUA*)
37. **Unplayable Faction Armors SSE 2k SWF** (`204,86 MB` • *Snipey360_NordwarUA*)
38. **Opulent Outfits 1K Mage Robe Overhaul** (`101,87 MB` • *Substill*)
39. **Divergence - Compendium of Beasts - AIO - 1K** (`163,66 MB` • *TXTEC*)
40. **Fluffworks (Fluffy Animals) Quality 2K** (`160,40 MB` • *Mandoo6435*)
41. **Embers XD V 3.2.8 (1K) - Lux Orbis Edition** (`56,44 MB` • *FatalIllusion*)
42. **VAE2 - Visual Animated Enchants 2-023** (`9,41 MB` • *l3st4t75*)

### ZONA 7 — NPCs High-Poly Nível PC (`Pandorable Mega Pack`) & Pele SSS (`#43` → `#46`)
43. **Pandorable Mega Pack** (`859,31 MB` • *MeisterB*)
44. **RS Children Optimized** (`29,42 MB` • *Mandoo6435*)
45. **Bella Beauty AND THE BEASTS Bundle** (`107,01 MB` • *basspainter*)
46. **Subsurface Scattering Shaders for Skins** (`41 KB` • *youngemmawatson*)

### ZONA 8 — Esqueleto, Movimento 360° & Animações Verolevi (`#47` → `#51`)
47. **Comprehensive First Person Animation Overhaul - CFPAO** (`830 KB` • *Devilsplay77*)
48. **XP32 Maximum Skeleton Special Extended Plus** (`1,63 MB` • *BraccaMykar79*)
49. **360 Walk and Run Standalone** (`750 KB` • *Skyfall515*) — **Obrigatoriamente ACIMA de `#50 Verolevi`** para ativar o 360° mantendo as animações modernas do *Verolevi* vencendo!
50. **Verolevi Animations AiO** (`7,40 MB` • *AdamVB*) — *Goetia* (magos) + *Leviathan II* + *Vanargand*, com regeneração natural intacta.
51. **VioLens - A Killmove Mod SE [XB1]** (`1,25 MB` • *The-Reko*) — Ative `Player Killmove Immunity = ON` no livro in-game.

### ZONA 9 — Grama Viva 2026 (`Wildlands Renewal DCE`) & Floresta Mítica (`#52` → `#58`)
52. **Wildlands Renewal - DCE Version (Grass Only)** (`241,17 MB` • *CegoPorts* • `ESL`) — Grama silvestre + barrancos revestidos com heras 3D via `#25 High Quality Ivy`.
53. **Wildlands Renewal - Green Tundra Patch** (`4 KB` • *CegoPorts_Patches* • `ESL`) — **Imediatamente abaixo de `#52`**; tundra verde esmeralda alinhada ao `#69 Green Tundra LOD`.
54. **Landscape Fixes For Grass Mods** (`7,81 MB` • *Code1k*) — **Obrigatoriamente abaixo de `#52`/`#53`**.
55. **Cathedral Plants and Mushrooms 2k** (`96,98 MB` • *vagueraptor*)
56. **Draco's 3D Plants & Shrubs (2k-2k)** (`36,67 MB` • *lexifer452*)
57. **Fabled Forests of Mythic Proportions 1K** (`91,79 MB` • *BeanPVGaming*) — Florestas colossais de escala mítica em `1K` otimizado com LODs.
58. **Alpine Forest of Whiterun Valley XB1** (`1,01 MB` • *Aenohesa*)

### ZONA 10 — Cidades, Castelos & Cidadelas Medievais Grandiosas + LODs (`#59` → `#69`)
59. **The Great Cities, Towns, and Villages Bundle** (`47,89 MB` • *basspainter*)
60. **JK's Skyrim - All in One by jkrojmal & Teabag86** (`11,91 MB` • *campolo313*)
61. **The Great Cities, Towns, and Villages Bundles / JK's Skyrim AIO Patch** (`1,45 MB` • *basspainter*)
62. **Fortified Whiterun** (`17,06 MB` • *Skyfall515*)
63. **Capital Whiterun Expansion with Fixes - No Planks** (`27,78 MB` • *FM07*)
64. **Fortified Whiterun - JK’s Skyrim Patch** (`10 KB` • *Skyfall515*)
65. **FYX - Fortified Whiterun Consistency Patch** (`930 KB` • *Skyfall515*)
66. **Capital Whiterun Expansion - Fortified Whiterun Patch** (`51 KB` • *FatalIllusion*)
67. **Trees In Cities for JK's Skyrim** (`92 KB` • *substill*)
68. **SRP LODs (Medium Resolution)** (`462,96 MB` • *BraccaMykar79*)
69. **Green Tundra LOD** (`8,75 MB` • *AceeQ*)

### ZONA 11 — Atmosfera Cinematográfica `DAWN v2`, `DVLaSS`, Névoa, Água & Luz Externa (`#70` → `#79`)
70. **Picta Series - Improved Sky Meshes** (`980 KB` • *basspainter*) — **Acima do `#71 DAWN v2`**.
71. **DAWN: Dramatic Atmospheres, Weathers, & Nature** (`146,42 MB` • *clofas1*)
72. **DVLaSS - Dynamic Volumetric Lighting and Sun Shadows** (`5,16 MB` • *CegoPorts* • `ESL`) — Zero conflito `WTHR` com `DAWN v2`.
73. **Volumetric Mists- Mainland and Solstheim (Performance version)** (`1,97 MB` • *basspainter*)
74. **R.A.S.S. (Shaders and Effects)** (`25,54 MB` • *Skyfall515*)
75. **DAWN Waters w/ Natural Waterfalls** (`14,69 MB` • *clofas1*)
76. **Lux Via v 2.2 - Plugin** (`798 KB` • *FatalIllusion*)
77. **Lux Orbis v 4.5 - Plugin** (`24,47 MB` • *FatalIllusion*)
78. **Lux Orbis / JK's Skyrim AIO Patch** (`256 KB` • *basspainter*)
79. **Lux Orbis / The Great Cities, Towns, and Villages Bundle Patch** (`92 KB` • *basspainter*)

### ZONA 12 — Iluminação Interna Cinema (`WSRT + Luminosity + RLO`), Estabilidade & Start (`#80` → `#87`)
80. **Window Shadows RT - Updated (Standalone)** (`9,60 MB` • *FatalIllusion*) — **Obrigatoriamente ACIMA de `#81 Luminosity` → `#82 RLO Interiors`**!
81. **Luminosity Lighting Overhaul v 4.2** (`240 KB` • *JonnyWang13*)
82. **RLO Interiors - No Light Source Changes** (`90 KB` • *WillOhTheWisp*)
83. **Modern Brawl Bug Fix [XB1]** (`16 KB` • *EnaiSiaion*) — Corrige hostilidade no treino com Vilkas e duelos de taverna.
84. **[XB1] Insignificant Object Remover** (`2 KB` • *AKcelsior*) — Limpa pedrinhas/detritos sem mexer na densidade da grama *(nunca use `Simple Performance INI Tweaks`, pois ele força `iMinGrassSize=75`!)*.
85. **Debug Menu** (`590 KB` • *SkylerModder*) — Ferramenta de inspeção, atributos e teleporte seguro (`MoveTo`) no controle.
86. **Cheat Room (XB1)** (`1,25 MB` • *Bradenm1*) — Isolado no rodapé para nunca deslocar `FormID`s acima.
87. **Alternate Perspective - Alternate Start** (`4,93 MB` • *Guizzu*) — **Último da lista (`#87`)!**

---

## 4. Protocolo Smart-Sync & Ordenação Blindada em Modo Offline (`V2.5.0`)

1. **Smart-Sync Automático na `Library` (~20 Segundos no Navegador):** Abra `https://creations.bethesda.net/en/skyrim/library` logado, pressione `F12` → **Console**, cole o script **Smart-Sync V2.5 (87 Mods)** da aba *3. Ajuste / Sync V2.5* do Cockpit e aperte `Enter`. Ele limpa sobras antigas e confirma **`87/87`** no servidor.
2. **Download em Lote com 1 Clique:** Em *Creations → Options (`☰`)*, ative **Disable Missing Creation Check on Save** e clique em **"Download all Creations in my Library"** (`7,16 GiB` com **`~7,84 GiB` livres**!).
3. **⚠️ SEGREDO ANTI-EMBARALHAMENTO — Ordene em `Modo Offline` + `Quit` + Hard Reset:**
   - Evite *"Save Load Order to Bethesda.net"* (o menu online embaralha patches e desmarca mods).
   - Com tudo baixado, feche o Skyrim (`Quit`), vá em **Configurações do Xbox → Rede → Ficar Offline**, abra o Skyrim, ordene `#01` → `#87`, dê **`Quit`** no Skyrim e **segure o botão Xbox → Reiniciar Console** para limpar o cache de shaders!

---

## 5. Calibração In-Game "Cinema 35mm / Over-the-Shoulder + DAWN v2 + R.A.S.S." (2 Minutos)

1. **`DMH Busty Skeevers` (Livro no inventário):**
   - **3rd Person Skeever:** `Side +25` *(câmera sobre o ombro)* | `Height +5` | **Adaptive Skeever: `ON`** *(centraliza automaticamente em combate/magia)*.
   - **Display Skeever:** `FOV 85–90` | **DOF `0.20`–`0.25`** | `Softening 0.15` | `Shadow Fix ON` | `Snow Fix Mode 2`.
2. **`DAWN v2` (Poder `Cathedral Meditation`):**
   - `WorldView` → **`Vivid` (1×)** + **`Warm` (1×)** *(ou **`Natural` (1×)** para cinema mais sóbrio)*.
3. **`Display Enhancements` (Poder):**
   - **`Preset 28` (1×)** + `Contrast +1` | `Saturation +1` *(ou `+2`)* | `Sunlight Scale +2`.
4. **Livros `R.A.S.S.` & `VioLens`:**
   - Em *R.A.S.S. Options*, ajuste hálito frio, neve nos ombros, brilho molhado e gotas na lente.
   - Em *VioLens*, ative **`Player Killmove Immunity = ON`** para evitar finalizações instantâneas injustas em combate!
