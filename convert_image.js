const sharp = require('sharp');
const path = require('path');

const inputPath = path.join(__dirname, 'public', 'landing', 'IMG_1883.HEIC');
const outputPath = path.join(__dirname, 'public', 'landing', 'IMG_1883.jpg');

sharp(inputPath)
  .toFile(outputPath)
  .then(() => {
    console.log('Successfully converted HEIC to JPG');
  })
  .catch(err => {
    console.error('Error converting image:', err);
  });
