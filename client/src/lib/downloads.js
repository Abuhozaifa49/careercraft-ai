export async function downloadDocx(filename, lines) {
  const { Document, Packer, Paragraph, TextRun } = await import('docx')

  const doc = new Document({
    sections: [
      {
        children: lines.map((line) =>
          new Paragraph({
            children: [new TextRun({ text: line, size: line.startsWith('#') ? 32 : 24, bold: line.startsWith('#') })],
          }),
        ),
      },
    ],
  })
  const blob = await Packer.toBlob(doc)
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = filename
  anchor.click()
  URL.revokeObjectURL(url)
}
