import { PassThrough } from 'node:stream'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { LanguageProvider } from './i18n/LanguageContext.jsx'
import { AppShell } from './App.jsx'

/**
 * Derlemede bir adresin Fransızca gövdesini çizer (scripts/prerender.mjs).
 * Tembel parçalar (CAD kılavuzu) beklenir; progressiveChunkSize sonsuz olmasa
 * React büyük bölümü gizli bir kutuda ayrı gönderirdi.
 */
export function render(url) {
  return new Promise((resolve, reject) => {
    const { pipe } = renderToPipeableStream(
      <LanguageProvider>
        <StaticRouter location={url}>
          <AppShell />
        </StaticRouter>
      </LanguageProvider>,
      {
        progressiveChunkSize: Infinity,
        onAllReady() {
          const out = new PassThrough()
          const parts = []
          out.on('data', (c) => parts.push(c))
          out.on('end', () => resolve(Buffer.concat(parts).toString('utf8')))
          out.on('error', reject)
          pipe(out)
        },
        onShellError: reject,
        onError: reject,
      },
    )
  })
}
