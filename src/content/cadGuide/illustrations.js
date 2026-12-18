// Each chapter starts with its own control. More specific screenshots belong
// to the corresponding instruction so that direct search links include them.
export const stepTargets = {
  'start-3': ['railing'], 'start-4': ['width'], 'start-5': ['missing', 'outputs'],
  'mobile-2': ['phonePack', 'phoneQuote'],
  'project-1': ['save'], 'view-4': ['measure'],
  'stairs-2': ['rise'], 'stairs-8': ['stairPosts'],
  'posts-2': ['profile'], 'posts-5': ['cut'],
  'ferforje-2': ['posts'], 'missing-3': ['cut'],
  'fence-2': ['wall'], 'sheet-6': ['sheetPdf'],
  'pdf-1': ['basic', 'basicCut'],
  'pdf-2': ['pack', 'packPdf'],
  'pdf-3': ['cut', 'cutPdf'],
  'pdf-4': ['quote', 'quotePdf'],
  'pdf-5': ['phonePack', 'phonePdf'],
  'pdf-6': ['sheet', 'sheetPdf'],
  'cut-6': ['cutPdf'], 'pack-2': ['packages'], 'pack-4': ['docLang', 'packPdf'],
  'quote-8': ['quotePdf'], 'print-1': ['cutPdf', 'quotePdf'], 'print-3': ['packPdf'],
  'draw-2': ['open'], 'resize-2': ['open'], 'display-1': ['save'],
}

export function chapterTarget(id) {
  if (id === 'pdf') return null
  return id === 'print' ? 'paper' : id
}

