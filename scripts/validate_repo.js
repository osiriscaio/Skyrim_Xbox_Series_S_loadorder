const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

function assert(cond, msg) {
  if (!cond) {
    console.error(`❌ FALHA: ${msg}`);
    process.exit(1);
  }
}

console.log('=== SUÍTE DE VALIDAÇÃO SKYRIM XBOX DUAL-CONSOLE (v2.6.0) ===');

// 1. Verificar arquivos essenciais
for (const rel of [
  'index.html',
  'assets/tailwindcss.min.js',
  'data/verified_v2_manifest.json',
  'data/verified_xb1_fat_manifest.json',
  'docs/load_order_fotorrealista_2026_xbox_series_s.md',
  'docs/load_order_xbox_one_fat_5gb.md',
  'docs/planning/plano_impl_v1.md',
  'docs/planning/plano_impl_v2.md',
  'docs/planning/plano_impl_v3.md',
  'docs/planning/plano_impl_v4.md',
  'docs/planning/plano_impl_v5.md',
  'README.md',
  'API_REFERENCE.md',
  'CHANGELOG.md',
  'TESTING.md',
  '.dockerignore',
  '.nojekyll'
]) {
  assert(fs.existsSync(path.join(ROOT, rel)), `Arquivo obrigatório ausente: ${rel}`);
}
console.log('✅ 1/5 Estrutura obrigatória de arquivos Dual-Console verificada.');

// 2. Validar sintaxe e execução do index.html em VM isolada (ambos os consoles!)
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
assert(html.includes('./assets/tailwindcss.min.js'), 'index.html deve carregar ./assets/tailwindcss.min.js localmente');
assert(html.includes('id="consoleSelectModal"'), 'index.html deve conter a modal inicial de seleção de console');
assert(html.includes('id="btnConsoleSeriesS"') && html.includes('id="btnConsoleXb1Fat"'), 'index.html deve conter seletor de console no header');
const inlineScripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]);
assert(inlineScripts.length === 2, `Esperados 2 scripts inline em index.html, encontrados ${inlineScripts.length}`);

for (let i = 0; i < inlineScripts.length; i++) {
  new vm.Script(inlineScripts[i], { filename: `index-inline-${i}.js` });
}

const elements = {};
const sandbox = {
  window: { open: () => {}, isSecureContext: true },
  document: {
    body: { appendChild: () => {}, removeChild: () => {} },
    documentElement: { style: { setProperty: () => {} } },
    createElement: () => ({ style: {}, setAttribute: () => {}, focus: () => {}, select: () => {}, setSelectionRange: () => {}, click: () => {} }),
    execCommand: () => true,
    getElementById: (id) => {
      if (!elements[id]) {
        elements[id] = {
          textContent: '',
          innerHTML: '',
          value: '',
          style: {},
          setAttribute: () => {},
          classList: { add: () => {}, remove: () => {}, toggle: () => {} }
        };
      }
      return elements[id];
    }
  },
  localStorage: { getItem: () => null, setItem: () => {} },
  navigator: { clipboard: { writeText: async () => {} } },
  getComputedStyle: () => ({ getPropertyValue: () => '#0b0f17' }),
  setTimeout,
  clearTimeout
};
vm.runInNewContext(inlineScripts[1], sandbox);

// Test Series S scripts
for (const boxId of ['clearLibraryScriptBox', 'automationScriptBox']) {
  const snippet = elements[boxId]?.textContent || '';
  assert(snippet.length > 500, `Script Series S vazio em #${boxId}`);
  new vm.Script(snippet, { filename: `series_s_${boxId}.js` });
}

// Switch to Xbox One Fat in VM and validate generated scripts!
sandbox.selectConsole('xb1_fat', true);
assert(sandbox.MODS.length === 61, 'Ao selecionar xb1_fat, MODS deve ter 61 itens');
const xb1AutoSnippet = elements['automationScriptBox']?.textContent || '';
assert(xb1AutoSnippet.includes('Xbox One Fat') && xb1AutoSnippet.length > 500, 'Smart-Sync Xbox One Fat deve ser gerado ao trocar console');
new vm.Script(xb1AutoSnippet, { filename: 'xb1_fat_automationScriptBox.js' });

// Switch back to Series S
sandbox.selectConsole('series_s', false);
assert(sandbox.MODS.length === 87, 'Ao voltar para series_s, MODS deve ter 87 itens');
console.log('✅ 2/5 Sintaxe JS, alternância Dual-Console e geradores Smart-Sync validados via node:vm.');

// 3. Paridade estrita de ambos os manifestos + guardas de ordem LLO2
const sManifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/verified_v2_manifest.json'), 'utf8'));
const xb1Manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/verified_xb1_fat_manifest.json'), 'utf8'));

assert(sManifest.length === 87 && sandbox.PROFILES.series_s.mods.length === 87, 'Manifesto Series S deve conter 87 mods.');
for (let i = 0; i < 87; i++) {
  assert(sManifest[i].id === i + 1 && sandbox.PROFILES.series_s.mods[i].id === i + 1, `ID Series S fora de sequência em ${i + 1}`);
  assert(sManifest[i].bnetId === sandbox.PROFILES.series_s.mods[i].bnetId, `Divergência UUID Series S em #${i + 1}`);
}
assert(sManifest[48].bnetId === '8bd2036e-7fdf-4ee2-9f2a-1ddf447d1ef5' && sManifest[49].bnetId === 'a2ca2c40-ffab-4c55-b6c2-ac8e428903c1', 'Series S: #49 360 Walk deve ficar acima de #50 Verolevi');
assert(sManifest[51].bnetId === '91a34e6a-f189-40ee-813f-841e0b8eca23' && sManifest[52].bnetId === 'e27f9eeb-1273-477c-a4f8-d157dc9edaf2', 'Series S: #52 Wildlands DCE + #53 Green Tundra Patch');
assert(sManifest[56].bnetId === '9a6af37b-cb38-4ddc-b5f8-cb7ddea9cba3', 'Series S: #57 deve ser Fabled Forests of Mythic Proportions 1K');
assert(sManifest[79].bnetId === '49146818-60db-4fa0-bb27-b62cf0c6df04' && sManifest[80].bnetId === '4f04e813-b710-49f2-a028-2130dd8cec4a', 'Series S: #80 Window Shadows RT acima de #81 Luminosity');
assert(!sManifest.some(m => m.bnetId === 'acf7eb2a-db4b-4163-a291-9d3a456399c3'), 'Series S: Simple Performance INI Tweaks não permitido');

assert(xb1Manifest.length === 61 && sandbox.PROFILES.xb1_fat.mods.length === 61, 'Manifesto Xbox One Fat deve conter 61 mods.');
for (let i = 0; i < 61; i++) {
  assert(xb1Manifest[i].id === i + 1 && sandbox.PROFILES.xb1_fat.mods[i].id === i + 1, `ID Xbox One Fat fora de sequência em ${i + 1}`);
  assert(xb1Manifest[i].bnetId === sandbox.PROFILES.xb1_fat.mods[i].bnetId, `Divergência UUID Xbox One Fat em #${i + 1}`);
}
assert(xb1Manifest[15].bnetId === 'db22edc7-d952-4fcb-bfeb-e5c69f697f26', 'Xbox One Fat: #16 deve ser A SMIM Against God');
assert(xb1Manifest[38].bnetId === '8bd2036e-7fdf-4ee2-9f2a-1ddf447d1ef5' && xb1Manifest[39].bnetId === 'a2ca2c40-ffab-4c55-b6c2-ac8e428903c1', 'Xbox One Fat: #39 360 Walk acima de #40 Verolevi');
assert(xb1Manifest[41].bnetId === '9b085660-ba68-4140-bb62-3bedd571cca2' && xb1Manifest[42].bnetId === '3a0b885e-b068-4bf9-80dd-ecddf878d5a4', 'Xbox One Fat: #42 Skoglendi seguido de #43 Less Grass 60 Version');
assert(xb1Manifest[45].bnetId === '8ee651c7-6aca-4da0-abff-1ee12243808c', 'Xbox One Fat: #46 deve ser Happy Little Trees - Larger Trees');
assert(xb1Manifest[46].bnetId === '060bbe7b-e9cb-4166-9a6c-49214ed13258', 'Xbox One Fat: #47 deve ser Spaghetti\'s AIO / Capitals and Towns / Trees in Cities');
assert(xb1Manifest[53].bnetId === '49146818-60db-4fa0-bb27-b62cf0c6df04' && xb1Manifest[54].bnetId === '4f04e813-b710-49f2-a028-2130dd8cec4a', 'Xbox One Fat: #54 Window Shadows RT acima de #55 Luminosity');
console.log('✅ 3/5 Paridade estrita Series S (87/87) e Xbox One Fat (61/61) + guardas LLO2 confirmados.');

// 4. Linker Binário TES4/MAST + Orçamento de ambos os consoles
function verifyLinkerAndBudget(manifest, capGib, label) {
  const provided = new Map([
    ['skyrim.esm', 0], ['update.esm', 0], ['dawnguard.esm', 0], ['hearthfires.esm', 0], ['dragonborn.esm', 0],
    ['ccbgssse001-fish.esm', 0], ['ccbgssse025-advdsgs.esm', 0], ['ccbgssse037-curios.esl', 0],
    ['ccqdrsse001-survivalmode.esl', 0], ['_resourcepack.esl', 0]
  ]);
  let totalBytes = 0, maxBytes = 0;
  for (const m of manifest) {
    totalBytes += m.bytes;
    if (m.bytes > maxBytes) maxBytes = m.bytes;
    for (const f of (m.files || [])) {
      if (/\.(esp|esm|esl)$/i.test(f)) provided.set(f.toLowerCase(), m.id);
    }
  }
  for (const m of manifest) {
    for (const dep of (m.deps || [])) {
      const slot = provided.get(dep.toLowerCase());
      assert(slot !== undefined, `[${label}] Master ausente em #${m.id} (${m.title}): ${dep}`);
      assert(slot <= m.id, `[${label}] Violação de ordem LLO2 em #${m.id} (${m.title}): requer ${dep} em #${slot}`);
    }
  }
  const totalGib = totalBytes / (1024 ** 3);
  const freeGib = capGib - totalGib;
  const maxGib = maxBytes / (1024 ** 3);
  assert(totalGib < capGib && freeGib > maxGib, `[${label}] Orçamento inválido: total=${totalGib.toFixed(2)} GiB / ${capGib} GiB, livre=${freeGib.toFixed(2)} GiB, maior=${maxGib.toFixed(2)} GiB`);
  return { totalGib, freeGib, maxGib };
}

const bS = verifyLinkerAndBudget(sManifest, 15.0, 'Series S');
const b1 = verifyLinkerAndBudget(xb1Manifest, 5.0, 'Xbox One Fat');
console.log(`✅ 4/5 Linker TES4/MAST (0 erros) aprovado — Series S: ${bS.totalGib.toFixed(2)}/15 GiB (livre ${bS.freeGib.toFixed(2)}) | Xbox One Fat: ${b1.totalGib.toFixed(2)}/5 GiB (livre ${b1.freeGib.toFixed(2)}).`);

// 5. Higiene e segurança
const textFiles = [
  'index.html', 'README.md', 'API_REFERENCE.md', 'CHANGELOG.md', 'TESTING.md',
  'docs/load_order_fotorrealista_2026_xbox_series_s.md',
  'docs/load_order_xbox_one_fat_5gb.md',
  'docs/planning/plano_impl_v1.md',
  'docs/planning/plano_impl_v2.md',
  'docs/planning/plano_impl_v3.md',
  'docs/planning/plano_impl_v4.md',
  'docs/planning/plano_impl_v5.md',
  '.agents/PROJECT_MEMORY.md'
];
for (const rel of textFiles) {
  const content = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  assert(!/C:[/\\]Users[/\\]/i.test(content), `Caminho local detectado em ${rel}`);
  assert(!/E:[/\\]Projetos[/\\]/i.test(content), `Caminho local E:\\Projetos detectado em ${rel}`);
  assert(!/conversation:\/\//i.test(content), `Link interno conversation:// detectado em ${rel}`);
  assert(!/\bVTI\b/.test(content), `Sigla corporativa indevida detectada em ${rel}`);
}
console.log('✅ 5/5 Auditoria de higiene, privacidade e segurança aprovada (0 vazamentos).');
console.log('🎯 TODOS OS TESTES DUAL-CONSOLE PASSARAM COM 100% DE SUCESSO!');
