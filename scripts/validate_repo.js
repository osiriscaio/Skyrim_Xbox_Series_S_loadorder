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

console.log('=== SUÍTE DE VALIDAÇÃO SKYRIM XBOX SERIES S LOAD ORDER (v2.5.0) ===');

// 1. Verificar arquivos essenciais
for (const rel of [
  'index.html',
  'assets/tailwindcss.min.js',
  'data/verified_v2_manifest.json',
  'docs/load_order_fotorrealista_2026_xbox_series_s.md',
  'docs/planning/plano_impl_v1.md',
  'docs/planning/plano_impl_v2.md',
  'docs/planning/plano_impl_v3.md',
  'docs/planning/plano_impl_v4.md',
  'README.md',
  'API_REFERENCE.md',
  'CHANGELOG.md',
  'TESTING.md',
  '.dockerignore',
  '.nojekyll'
]) {
  assert(fs.existsSync(path.join(ROOT, rel)), `Arquivo obrigatório ausente: ${rel}`);
}
console.log('✅ 1/5 Estrutura obrigatória de arquivos verificada.');

// 2. Validar sintaxe e execução do index.html em VM isolada
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
assert(html.includes('./assets/tailwindcss.min.js'), 'index.html deve carregar ./assets/tailwindcss.min.js localmente');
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

for (const boxId of ['hotfixArmorScriptBox', 'clearLibraryScriptBox', 'automationScriptBox']) {
  const snippet = elements[boxId]?.textContent || '';
  assert(snippet.length > 500, `Script gerado vazio em #${boxId}`);
  new vm.Script(snippet, { filename: `${boxId}.js` });
}
console.log('✅ 2/5 Sintaxe JS e geradores de automação validados via node:vm.');

// 3. Paridade estrita entre index.html MODS e data/verified_v2_manifest.json
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/verified_v2_manifest.json'), 'utf8'));
assert(manifest.length === 87 && sandbox.MODS.length === 87, 'Manifesto V2.5.0 deve conter exatos 87 mods.');
for (let i = 0; i < 87; i++) {
  assert(manifest[i].id === i + 1 && sandbox.MODS[i].id === i + 1, `ID fora de sequência na posição ${i + 1}`);
  assert(manifest[i].bnetId === sandbox.MODS[i].bnetId, `Divergência de UUID no slot #${i + 1}`);
}

// Guardas de posicionamento crítico V2.5.0
assert(sandbox.MODS[7].bnetId === '2e7b2cec-c841-4b3f-8682-1ac93ce328d4', 'Slot #08 deve ser Kittytails VFX AIO (.esl topo fixo)');
assert(sandbox.MODS[8].bnetId === '29b8495b-6f70-4130-afd8-fea999034f81', 'Slot #09 deve ser Nordic SkyHUD');
assert(sandbox.MODS[9].bnetId === '91a5022a-9a0b-41a5-b253-4027d200b071', 'Slot #10 deve ser Dialogue Interface ReShaped');
assert(sandbox.MODS[20].bnetId === '7e36138e-9e43-4ed5-803e-d0037f6979d5', 'Slot #21 deve ser Skytone - Myriad of Miscellanea - Performance');
assert(sandbox.MODS[24].bnetId === 'f9ccd915-2485-41e2-9644-8792c34ce0dd', 'Slot #25 deve ser High Quality Ivy Replacer 1k (acima da Zona 9)');
assert(sandbox.MODS[25].bnetId === 'df9d597d-49cb-427f-8ae9-fe0056740d2b', 'Slot #26 deve ser SRP Architecture & DLCs 1k512');
assert(sandbox.MODS[34].bnetId === '4f64358b-a5df-4790-bac1-4ac33cf114da', 'Slot #35 deve ser Simply Realistic Armors & Weapons');
assert(sandbox.MODS[37].bnetId === 'a900cbe9-89de-49b4-9e13-35a263fafbc6', 'Slot #38 deve ser Opulent Outfits 1K Mage Robe Overhaul');
assert(sandbox.MODS[48].bnetId === '8bd2036e-7fdf-4ee2-9f2a-1ddf447d1ef5', 'Slot #49 deve ser 360 Walk and Run Standalone (acima de Verolevi)');
assert(sandbox.MODS[49].bnetId === 'a2ca2c40-ffab-4c55-b6c2-ac8e428903c1', 'Slot #50 deve ser Verolevi Animations AiO');
assert(sandbox.MODS[51].bnetId === '91a34e6a-f189-40ee-813f-841e0b8eca23', 'Slot #52 deve ser Wildlands Renewal - DCE Version (Grass Only)');
assert(sandbox.MODS[52].bnetId === 'e27f9eeb-1273-477c-a4f8-d157dc9edaf2', 'Slot #53 deve ser Wildlands Renewal - Green Tundra Patch');
assert(sandbox.MODS[53].bnetId === '01132b5b-c389-4706-ba70-cfaeb5991934', 'Slot #54 deve ser Landscape Fixes For Grass Mods (abaixo do Wildlands)');
assert(sandbox.MODS[56].bnetId === '9a6af37b-cb38-4ddc-b5f8-cb7ddea9cba3', 'Slot #57 deve ser Fabled Forests of Mythic Proportions 1K');
assert(sandbox.MODS[69].bnetId === '8d625ecb-0a7f-4a96-b5d1-333ac1fe757a', 'Slot #70 deve ser Picta Series - Improved Sky Meshes (acima de DAWN)');
assert(sandbox.MODS[71].bnetId === '5844cccc-cb57-4029-9fd7-8f8a3df11e12', 'Slot #72 deve ser DVLaSS (abaixo de DAWN)');
assert(sandbox.MODS[79].bnetId === '49146818-60db-4fa0-bb27-b62cf0c6df04', 'Slot #80 deve ser Window Shadows RT (acima de Luminosity)');
assert(sandbox.MODS[80].bnetId === '4f04e813-b710-49f2-a028-2130dd8cec4a', 'Slot #81 deve ser Luminosity Lighting Overhaul v 4.2');
assert(sandbox.MODS[81].bnetId === '86f28d72-7fcc-4d45-bc16-0a24fbc73342', 'Slot #82 deve ser RLO Interiors - No Light Source Changes');
assert(sandbox.MODS[84].bnetId === 'd408e0b7-b136-44d3-9566-8c5e7d213a9d', 'Slot #85 deve ser Debug Menu');
assert(sandbox.MODS[85].bnetId === '39c6a829-bfca-4af7-9588-3745e23d6e9c', 'Slot #86 deve ser Cheat Room (XB1)');
assert(sandbox.MODS[86].bnetId === '07b6749e-71f1-4c60-8a2b-f9e77d888b3c', 'Slot #87 deve ser Alternate Perspective - Alternate Start');
assert(!manifest.some(m => m.bnetId === 'acf7eb2a-db4b-4163-a291-9d3a456399c3'), 'Simple Performance INI Tweaks não deve estar na V2.5.0 (corta densidade da grama!)');
console.log('✅ 3/5 Paridade estrita 87/87 UUIDs e guardas LLO2 V2.5.0 confirmados.');

// 4. Validação de dependências TES4/MAST e orçamento de 15 GiB
const provided = new Map([
  ['skyrim.esm', 0], ['update.esm', 0], ['dawnguard.esm', 0], ['hearthfires.esm', 0], ['dragonborn.esm', 0],
  ['ccbgssse001-fish.esm', 0], ['ccbgssse025-advdsgs.esm', 0], ['ccbgssse037-curios.esl', 0],
  ['ccqdrsse001-survivalmode.esl', 0], ['_resourcepack.esl', 0]
]);
let totalBytes = 0;
let maxBytes = 0;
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
    assert(slot !== undefined, `Master ausente em #${m.id} (${m.title}): ${dep}`);
    assert(slot <= m.id, `Violação de ordem LLO2 em #${m.id} (${m.title}): requer ${dep} posicionado depois (#${slot})`);
  }
}
const totalGib = totalBytes / (1024 ** 3);
const freeGib = 15.0 - totalGib;
const maxGib = maxBytes / (1024 ** 3);
assert(totalGib < 15.0 && freeGib > maxGib, `Orçamento inválido: total=${totalGib.toFixed(2)} GiB, livre=${freeGib.toFixed(2)} GiB, maior=${maxGib.toFixed(2)} GiB`);
console.log(`✅ 4/5 Linker TES4/MAST (0 erros) e orçamento (${totalGib.toFixed(2)} GiB / 15,00 GB, livre ${freeGib.toFixed(2)} GiB) aprovados.`);

// 5. Higiene e segurança (sem caminhos locais de usuário nem termos indevidos)
const textFiles = [
  'index.html', 'README.md', 'API_REFERENCE.md', 'CHANGELOG.md', 'TESTING.md',
  'docs/load_order_fotorrealista_2026_xbox_series_s.md',
  'docs/planning/plano_impl_v1.md',
  'docs/planning/plano_impl_v2.md',
  'docs/planning/plano_impl_v3.md',
  'docs/planning/plano_impl_v4.md',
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
console.log('🎯 TODOS OS TESTES PASSARAM COM 100% DE SUCESSO!');
