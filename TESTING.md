# Guia de Testes e Auditoria de Qualidade (`TESTING.md`)

**Versão Auditada:** `v2.5.0`

---

## 1. Execução Rápida da Suíte Automatizada (`npm test`)

Na raiz do repositório (`Node.js >= 20`, zero pacotes externos necessários):

```powershell
npm test
```

O script `scripts/validate_repo.js` executa 5 baterias determinísticas (também executadas automaticamente no GitHub Actions antes de qualquer publicação no GitHub Pages):

1. **Compilação & Execução JavaScript (`node:vm`):** Extrai todos os blocos `<script>` de `index.html`, valida sintaxe estrita e executa a inicialização completa em DOM simulado, compilando também os 3 scripts gerados dinamicamente (`hotfixArmorScriptBox`, `clearLibraryScriptBox` e `automationScriptBox`).
2. **Paridade Estrita de Manifesto (`87/87`):** Garante que `window.MODS` em `index.html` e `data/verified_v2_manifest.json` possuam exatamente `87` itens com `id` sequencial (`1..87`), `bnetId` (UUIDs) 100% idênticos e todas as guardas de ordem LLO2 críticas (ex.: `#49 360 Walk and Run` acima de `#50 Verolevi`, `#52 Wildlands Renewal DCE` → `#53 Green Tundra Patch` acima de `#54 Landscape Fixes`, `#70 Picta` acima de `#71 DAWN v2`, `#80 Window Shadows RT` acima de `#81 Luminosity` → `#82 RLO Interiors`, e ausência estrita de `Simple Performance INI Tweaks`).
3. **Linker Binário `TES4/MAST` (`0` Missing Masters / `0` Order Violations):** Verifica todas as dependências `deps` de cada um dos `87` pacotes contra os arquivos `.esm`/`.esp`/`.esl` providos pelos slots anteriores + jogo base SE 1.6 gratuito (`Skyrim.esm`, `Update.esm`, `Dawnguard.esm`, `HearthFires.esm`, `Dragonborn.esm`, `ccBGSSSE001-Fish.esm`, `ccBGSSSE025-AdvDSGS.esm`, `ccBGSSSE037-Curios.esl`, `ccQDRSSE001-SurvivalMode.esl`, `_ResourcePack.esl`).
4. **Orçamento do Xbox Series S (`15,00 GB` Cap & Regra do Espaço Duplo):** Confirma tamanho total **`7,16 GiB`** (`< 15,00 GiB`) e folga livre **`~7,84 GiB`** (mais de `9×` o maior pacote individual de `859,31 MB` — *Pandorable Mega Pack*).
5. **Auditoria de Segurança & Higiene de Repositório:** Varre todos os arquivos versionados garantindo `0` caminhos locais de máquina, `0` tokens privados e presença de `assets/tailwindcss.min.js`.

---

## 2. Evidências Empíricas Homologadas na `v2.5.0`

| Auditoria | Escopo | Resultado |
| :--- | :--- | :--- |
| **Estabilização VRAM `1K512` + Magos Grandiosos + `Verolevi`** | Auditoria `.ckm`/`TES4` + teste prolongado no Xbox Series S em Whiterun, Jorrvaskr, dungeons e combates com `#26 SRP 1k512`, `#21 Myriad Performance`, `#08 Kittytails VFX (.esl)`, `#15 Odin (SWF)`, `#16 KittyTail Spells`, `#17 Strange Runes Lite`, `#18 Praedy's Staves 1k (ESL)`, `#38 Opulent Outfits 1K` e `#50 Verolevi` | **Aprovado (`7,16 GiB` totais, `-3,90 GiB` vs. `v2.3.1`; regeneração natural restaurada; `0` crashes em Whiterun/Jorrvaskr)** |
| **Grama Viva 2026 & Floresta Mítica (`Zona 9`)** | Inspeção binária de `.esp`/`.ini` de `#52 Wildlands Renewal - DCE Version (Grass Only)` (`iMinGrassSize=60`, `ESL=true`), `#53 Wildlands Renewal - Green Tundra Patch` (`Deps: Groundcover.esp`, `ESL=true`), `#57 Fabled Forests of Mythic Proportions 1K` (`91,79 MB`) e remoção do `Simple Performance INI Tweaks` (`iMinGrassSize=75`) | **Aprovado e validado visualmente no console (tundra verde esmeralda, barrancos c/ trepadeiras 3D via `#25 High Quality Ivy` e floresta mítica fluida)** |
| **Pacote Cinematográfico (`~44 MB`) & Compatibilidade `DAWN v2`** | Auditoria de `GRUPs`, `BSA` e `.swf` de `#10 Dialogue Interface ReShaped` (`ESL`), `#49 360 Walk and Run`, `#70 Picta` (`162` malhas de céu), `#72 DVLaSS` (`ESL`, `0 WTHR`), `#73 Volumetric Mists` (`0 WTHR`), `#74 R.A.S.S.` (`v3.2`), `#80 Window Shadows RT` (`147` feixes de janela) + `#81 Luminosity` + `#82 RLO Interiors` | **Aprovado (`0` conflitos `WTHR` com `DAWN v2`, `0` arquivos `startmenu.swf`/`bethesdanetlogin.swf`, `0` erros `TES4/MAST`)** |
| **Auditoria Multi-Viewport & WCAG 2.2 AA (`index.html`)** | Layout Mobile-First (`360px` a `1920px`), `tailwindcss.min.js` local, alvos de toque `>= 44×44px` e validação via `node:vm` | **Aprovado (`0` erros de sintaxe/execução JS e `0` dependências CDN externas)** |
