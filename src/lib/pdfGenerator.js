import jsPDF from 'jspdf'
import html2canvas from 'html2canvas-pro'

export async function downloadLetterPdf(node, fileName) {
  const canvas = await html2canvas(node, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
  })

  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const pageWidth = 210
  const pageHeight = 297
  const imgWidth = pageWidth
  const imgHeight = (canvas.height * pageWidth) / canvas.width

  let remainingHeight = imgHeight
  let position = 0
  const imgData = canvas.toDataURL('image/jpeg', 0.95)

  pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight)
  remainingHeight -= pageHeight

  while (remainingHeight > 1) {
    position -= pageHeight
    pdf.addPage()
    pdf.addImage(imgData, 'JPEG', 0, position, imgWidth, imgHeight)
    remainingHeight -= pageHeight
  }

  pdf.save(fileName)
}

export async function printLetterNode(node) {
  const iframe = document.createElement('iframe')
  iframe.style.position = 'fixed'
  iframe.style.right = '0'
  iframe.style.bottom = '0'
  iframe.style.width = '0'
  iframe.style.height = '0'
  iframe.style.border = 'none'
  document.body.appendChild(iframe)

  const doc = iframe.contentDocument
  doc.open()
  doc.write(`<!doctype html><html><head><meta charset="utf-8"><style>
    @page { size: A4; margin: 0; }
    html, body { margin: 0; padding: 0; background: #fff; }
    body { font-family: "Plus Jakarta Sans", Arial, sans-serif; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  </style></head><body>${node.outerHTML}</body></html>`)
  doc.close()

  await new Promise((resolve) => {
    if (iframe.contentDocument.readyState === 'complete') resolve()
    else iframe.onload = resolve
  })

  await new Promise((r) => setTimeout(r, 150))
  iframe.contentWindow.focus()
  iframe.contentWindow.print()
  setTimeout(() => {
    document.body.removeChild(iframe)
  }, 1000)
}
