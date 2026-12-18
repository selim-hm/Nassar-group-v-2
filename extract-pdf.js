const { PDFParse } = require('pdf-parse');
const fs = require('fs');
const path = require('path');

const brochuresDir = path.join(__dirname, 'public', 'brochures');
const files = fs.readdirSync(brochuresDir).filter(f => f.endsWith('.pdf'));

async function extractAll() {
  for (const file of files) {
    console.log(`\n=== ${file} ===`);
    const data = fs.readFileSync(path.join(brochuresDir, file));
    const uint8Data = new Uint8Array(data);
    try {
      const parser = new PDFParse(uint8Data);
      await parser.load();
      const result = await parser.getText();
      // result.text is the full text
      console.log(result.text.substring(0, 5000));
    } catch (e) {
      console.log(`ERROR: ${e.message}`);
    }
  }
}

extractAll();