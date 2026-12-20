// Chapter links used by the manual page. scripts/check-cad-guide.mjs verifies every id.
export const quick = ['start', 'stairs', 'posts', 'slope', 'pdf', 'quote', 'resize', 'display']
// Connect steps that span different parts of the desktop and mobile layouts.
export const related = {
  start: ['mobile', 'project', 'settings'], mobile: ['pdf', 'project'], project: ['licence', 'start'],
  settings: ['posts', 'slope'], view: ['walk', 'display'],
  stairs: ['plans', 'walk', 'missing', 'cut'], plans: ['stairs', 'export', 'cut'], posts: ['ferforje', 'slope', 'missing'],
  ferforje: ['posts', 'missing'], missing: ['cut', 'pack', 'takeoff'],
  slope: ['posts', 'well', 'modules'], well: ['stairs', 'slope'], aluminium: ['posts', 'export'],
  glass: ['slope', 'missing'], door: ['gate', 'export'], gate: ['door', 'export'],
  storefront: ['window', 'cut'], window: ['storefront'], fence: ['posts', 'cut'],
  mezzanine: ['missing', 'pack'], walk: ['stairs', 'missing'], pergola: ['roof', 'quote'],
  roof: ['custom', 'pergola'], custom: ['roof'], sheet: ['export', 'pdf'],
  cut: ['takeoff', 'pdf', 'print'], pdf: ['cut', 'pack', 'quote', 'licence'], pack: ['modules', 'print'], modules: ['slope', 'missing'],
  export: ['resize', 'layers', 'licence'], takeoff: ['prices', 'quote'], prices: ['quote'],
  quote: ['takeoff', 'print', 'licence'], print: ['pdf', 'cut'],
  draw: ['entities', 'snap', 'resize'], resize: ['draw', 'modify', 'export'],
  entities: ['modify', 'holes'], modify: ['snap'], snap: ['entities', 'holes'], holes: ['layers'], layers: ['export'],
  licence: ['help'], help: ['start', 'display'], display: ['view', 'project', 'help'],
}
// Text to type in the app. The hole command has a Turkish, a French and an English name.
export const examples = lang => ({
  'slope-6': ['2000 R 4000 R 2000', '3000@32 L 1200 L 3000@32'],
  'draw-3': ['REC', '0,0', '@200,100'],
  'entities-1': ['@100,0', '@100<30'],
  'holes-1': [{ tr: 'DELIK', fr: 'TROU' }[lang] || 'HOLE', '@20,20'],
  'settings-5': ['7016', '#383d42'],
})
