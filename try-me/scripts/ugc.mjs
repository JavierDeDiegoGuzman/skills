// Desde la raíz de un worktree de Proxus. Solo lee etiquetas, nunca evalúa código de la rama.
import { readFileSync, writeFileSync, unlinkSync } from 'node:fs'
import { randomUUID } from 'node:crypto'

const [command, ...names] = process.argv.slice(2)
const root = 'apps/ugc/'
const marker = '<!doctype html><!-- try-me:ugc:v1 -->'
const read = path => readFileSync(root + path, 'utf8')
if (command === 'remove') {
  const [file] = names
  if (names.length !== 1 || !/^try-me-[a-f0-9-]{36}\.html$/.test(file) || !read(file).startsWith(marker))
    throw Error('Indica el nombre del archivo temporal generado por try-me.')
  unlinkSync(root + file)
  process.exit(0)
}

const source = read('qa/index.html')
const catalog = source.split('const sections = [')[1]?.split('\n    ]')[0]
if (!catalog) throw Error('Revisa el formato del catálogo UGC en esta rama.')
const labels = [...catalog.matchAll(/^\s*\["([^"]+)",\s*"/gm)].map(match => match[1])
if (!labels.length) throw Error('No se encontraron casos QA.')
if (command === 'list') {
  console.log(labels.join('\n'))
  process.exit(0)
}
if (command !== 'create' || !names.length || names.length !== new Set(names).size)
  throw Error('Usa list, create "caso" ["otro caso"] o remove archivo.html')
for (const name of names) {
  if (labels.filter(label => label === name).length !== 1) throw Error('Caso ausente o ambiguo: ' + name)
}

const file = 'try-me-' + randomUUID() + '.html'
const html = marker + `
<html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Probar cambios · UGC</title>
<style>
  :root{font:16px/1.5 system-ui;color-scheme:light dark}
  body{max-width:38rem;margin:6vh auto;padding:0 1rem}
  button{display:block;width:100%;margin:12px 0;padding:16px;text-align:left;font:inherit;border:1px solid GrayText;border-radius:12px;cursor:pointer}
  strong,small{display:block}small{margin-top:5px}
  button:hover,button:focus-visible{outline:2px solid Highlight}
</style>
<h1>Probar cambios en UGC</h1>
<p>Abre un caso cada vez. Al cambiar, QA cierra la sesión anterior, limpia el navegador para este sitio y conserva los cambios en la base.</p>
<main></main><p role="status">Cargando casos…</p>
<a href="./qa/">Abrir el catálogo QA completo</a>
<iframe hidden title="Selector QA"></iframe>
<script type="module">
const names = ${JSON.stringify(names).replaceAll('<', '\\u003c')}
const frame = document.querySelector('iframe')
const status = document.querySelector('[role=status]')
frame.onload = () => {
  status.textContent = 'No se pudo cargar el selector QA. Comprueba el entorno y los casos.'
  const doc = frame.contentDocument
  // Si el navegador bloquea popups, QA navega dentro del iframe. Abre esa ruta a tamaño completo.
  if (doc && doc.URL !== 'about:blank' && doc.location.pathname !== new URL('./qa/', location.href).pathname) {
    if (doc.location.origin === location.origin) location.assign(doc.URL)
    return
  }
  const output = doc?.getElementById('status')
  if (!output || doc.documentElement.dataset.previewQa !== 'false') return
  const buttons = [...doc.querySelectorAll('#content button.row')]
  const items = document.createDocumentFragment()
  for (const name of names) {
    const matches = buttons.filter(el => el.querySelector('.row-name')?.textContent === name)
    if (matches.length !== 1) return
    const [original] = matches
    const button = document.createElement('button')
    const title = document.createElement('strong')
    title.textContent = name
    const detail = document.createElement('small')
    detail.textContent = original.querySelector('.row-detail')?.textContent || ''
    if (original.querySelector('.dot')) detail.textContent += ' · Modifica datos. Para repetir, pide otro caso preparado.'
    button.append(title, detail)
    button.onclick = () => original.click()
    items.append(button)
  }
  document.querySelector('main').replaceChildren(items)
  status.textContent = ''
  new MutationObserver(() => { status.textContent = output.textContent })
    .observe(output, {subtree:true, childList:true, characterData:true})
}
frame.src = './qa/'
</script></html>`
writeFileSync(root + file, html, {flag:'wx', mode:0o600})
console.log(file)
