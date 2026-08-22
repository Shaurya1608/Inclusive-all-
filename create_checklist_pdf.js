const { PDFDocument } = require('pdf-lib');
const fs = require('fs');

async function createPdf() {
  const pdfDoc = await PDFDocument.create();
  
  const files = [
    "public/checklist-2/WhatsApp Image 2026-08-07 at 7.21.28 AM.jpeg",
    "public/checklist-2/WhatsApp Image 2026-08-07 at 7.21.29 AM.jpeg",
    "public/checklist-2/WhatsApp Image 2026-08-07 at 7.21.29 AM (1).jpeg",
    "public/checklist-2/WhatsApp Image 2026-08-07 at 7.21.30 AM.jpeg",
    "public/cecklist/WhatsApp Image 2026-08-07 at 7.21.30 AM.jpeg",
    "public/cecklist/WhatsApp Image 2026-08-07 at 7.21.30 AM (1).jpeg",
    "public/cecklist/WhatsApp Image 2026-08-07 at 7.21.31 AM.jpeg",
    "public/cecklist/WhatsApp Image 2026-08-07 at 7.21.31 AM (1).jpeg",
    "public/cecklist/WhatsApp Image 2026-08-07 at 7.21.31 AM (2).jpeg",
    "public/cecklist/WhatsApp Image 2026-08-07 at 7.21.32 AM.jpeg",
    "public/cecklist/WhatsApp Image 2026-08-07 at 7.21.32 AM (1).jpeg",
    "public/cecklist/WhatsApp Image 2026-08-07 at 7.21.32 AM (2).jpeg",
    "public/cecklist/WhatsApp Image 2026-08-07 at 7.21.33 AM.jpeg",
    "public/cecklist/WhatsApp Image 2026-08-07 at 7.21.33 AM (1).jpeg",
    "public/cecklist/WhatsApp Image 2026-08-07 at 7.21.33 AM (2).jpeg"
  ];

  for (const file of files) {
    const imageBytes = fs.readFileSync(file);
    const image = await pdfDoc.embedJpg(imageBytes);
    
    const { width, height } = image.scale(1);
    
    const page = pdfDoc.addPage([width, height]);
    page.drawImage(image, {
      x: 0,
      y: 0,
      width: width,
      height: height,
    });
  }

  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync('public/Developmental-Checklists.pdf', pdfBytes);
  console.log("PDF Created!");
}

createPdf().catch(console.error);
