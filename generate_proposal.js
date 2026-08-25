const { PDFDocument } = require('pdf-lib');
const fs = require('fs');

async function createProposal() {
  try {
    const pdfDoc = await PDFDocument.create();

    const img1Bytes = fs.readFileSync('public/Harmony Hub Brochure — Editable Text - Inside (Mission & Programs) (1).png');
    const img2Bytes = fs.readFileSync('public/Harmony Hub Brochure — Editable Text - Outside (Contact & CTA) (1).png');

    const img1 = await pdfDoc.embedPng(img1Bytes);
    const img2 = await pdfDoc.embedPng(img2Bytes);

    const page1 = pdfDoc.addPage([img1.width, img1.height]);
    page1.drawImage(img1, { x: 0, y: 0, width: img1.width, height: img1.height });

    const page2 = pdfDoc.addPage([img2.width, img2.height]);
    page2.drawImage(img2, { x: 0, y: 0, width: img2.width, height: img2.height });

    const pdfBytes = await pdfDoc.save();
    fs.writeFileSync('public/Partnership_Proposal.pdf', pdfBytes);
    console.log('Successfully created Partnership_Proposal.pdf');
  } catch (error) {
    console.error('Error creating PDF:', error);
  }
}

createProposal();
