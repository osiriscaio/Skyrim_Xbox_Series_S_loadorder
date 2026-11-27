# Guia de Testes e Auditoria de Qualidade (`TESTING.md`)

**Versão Auditada:** `v2.6.0` (Dual-Console: *Xbox Series S* + *Xbox One Fat*)

---

## 1. Execução Rápida da Suíte Automatizada (`npm test`)

Na raiz do repositório (`Node.js >= 20`, zero dependências externas):

```powershell
npm test
```

O script `scripts/validate_repo.js` executa 5 baterias determinísticas (também obrigatórias no GitHub Actions antes do deploy no GitHub Pages):

1. **Estrutura Dual-Console:** Confirma presença dos dois manifestos binários (`data/verified_v2_manifest.json` e `data/verified_xb1_fat_manifest.json`), ambos os blueprints em `docs/`, `assets/tailwindcss.min.js` local e documentos de governança.
2. **Compilação & Execução Dual-Console (`node:vm`):** Valida os 2 blocos `<script>` de `index.html`, verifica presença da modal inicial (`#consoleSelectModal`) e do seletor no header, executa a inicialização em `series_s`, compila `clearLibraryScriptBox` e `automationScriptBox` (87 mods), aciona `selectConsole('xb1_fat', true)` confirmando alternância para 61 mods e compila o `automationScriptBox` gerado para o **Xbox One Fat**.
3. **Paridade Estrita dos Dois Manifestos (`87/87` + `61/61`) & Guardas LLO2:** Valida todos os UUIDs e regras críticas de ordem em ambos os consoles (ex.: `360 Walk and Run` acima de `Verolevi`, `Window Shadows RT` acima de `Luminosity`, `Wildlands DCE → Green Tundra` no Series S, `Skoglendi → Less Grass 60 Version` no Xbox One Fat e ausência de `Simple Performance INI Tweaks`).
4. **Linker Binário `TES4/MAST` & Regra do Espaço Duplo (Ambos Consoles):**
   - **Xbox Series S / X:** `7,16 GiB / 15,00 GB` • **`~7,84 GiB` livres** (`> 9×` maior arquivo de `859,31 MB`) • **`0` erros `TES4/MAST`**.
   - **Xbox One Fat / S:** `3,77 GiB / 5,00 GB` • **`~1,23 GiB` livres** (`> 1,8×` maior arquivo de `686,11 MB`) • **`0` erros `TES4/MAST`**.
5. **Auditoria de Segurança & Higiene:** Garante `0` caminhos locais de máquina e `0` credenciais em todos os arquivos versionados.

---

## 2. Evidências Empíricas & Binárias Homologadas (`v2.6.0`)

| Auditoria | Escopo | Resultado |
| :--- | :--- | :--- |
| **Xbox Series S / X (`87` Mods • `7,16 GiB`)** | Homologado empiricamente no console + auditoria binária `.ckm` de `SRP 1k512`, `Myriad Performance`, Pacote Magos Grandiosos, `Verolevi + 360°`, `Wildlands Renewal DCE + Green Tundra`, `Fabled Forests Mythic 1K` e Pacote Cinematográfico completo | **Aprovado (`0` crashes, `0` erros `TES4/MAST`, `0` `.swf` perigosos)** |
| **Xbox One Fat / S (`61` Mods • `3,77 GiB`)** | Auditoria binária `.ckm`/`.ini`/`.esp` de todos os 14 pacotes adaptados (`A SMIM Against God`, `SRP Dungeons 1k512`, `Tamrielic 1K + Green`, `Skytone Cubemaps`, `New Legion 1k`, `Unplayable Factions 1k`, `Divine Embers HD`, `Skoglendi` `iMinGrassSize=35` + `Less Grass 60` `iMinGrassSize=60`, `Mari's Flora 1K`, `Happy Little Trees - Larger Trees`, `Spaghetti's AIO / Capitals / Trees in Cities` e `Lanterns of Skyrim SE`) | **Aprovado (`3,77 GiB / 5,00 GB`, `1,23 GiB` livres, `0` erros `TES4/MAST`, `0` AE pago, `0` `.swf` inseguro)** |
| **Alternância Dual-Console & Fluxo do Zero** | Teste funcional em VM isolada da modal inicial, troca de perfil no cabeçalho, adaptação dinâmica da Aba 3 (`Passo 1` + `Passo 2 Smart-Sync`) e preservação de progresso por `bnetId` | **Aprovado (`5/5` baterias verdes em `npm test`)** |
