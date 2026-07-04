const { ImagePool } = require('@squoosh/lib');
const fs = require('fs/promises');
const path = require('path');
const { cpus } = require('os');

const IMAGES_DIR = path.join(__dirname, 'assets/images');

const IMAGES = [
  'industrial-building-large-warehouse-interior-with-forklift-palette-with-goods-shelves.jpg',
  'low-angle-view-happy-warehouse-workers-communicating-while-working-with-shipment-industrial-storage-compartment.jpg',
  'two-warehouse-workers-walking-distribution-storage-area-discussing-about-logistics-organization.jpg',
  'warehouse-worker-writing-down-inventory-report-products-large-storage-area.jpg',
  'young-man-working-warehouse-with-boxes.jpg'
];

async function main() {
  console.log('Initializing ImagePool...');
  const pool = new ImagePool(cpus().length);
  
  for (const imageName of IMAGES) {
    const inputPath = path.join(IMAGES_DIR, imageName);
    const outputName = imageName.replace(/\.jpg$/, '.webp');
    const outputPath = path.join(IMAGES_DIR, outputName);
    
    try {
      console.log(`\nProcessing: ${imageName}`);
      const fileBuffer = await fs.readFile(inputPath);
      const originalSize = fileBuffer.length;
      console.log(`Original size: ${(originalSize / 1024 / 1024).toFixed(2)} MB`);
      
      const image = pool.ingestImage(fileBuffer);
      
      // Let's decode to get current dimensions so we only resize if width > 1920
      const decoded = await image.decoded;
      console.log(`Original dimensions: ${decoded.bitmap.width}x${decoded.bitmap.height}`);
      
      if (decoded.bitmap.width > 1920) {
        console.log('Resizing width to 1920px (maintaining aspect ratio)...');
        await image.preprocess({
          resize: {
            enabled: true,
            width: 1920
          }
        });
      }
      
      console.log('Encoding to WebP (quality: 75)...');
      await image.encode({
        webp: {
          quality: 75
        }
      });
      
      const encodedResult = await image.encodedWith.webp;
      const optimizedBuffer = encodedResult.binary;
      const optimizedSize = optimizedBuffer.length;
      
      await fs.writeFile(outputPath, optimizedBuffer);
      console.log(`Saved optimized image: ${outputName}`);
      console.log(`Optimized size: ${(optimizedSize / 1024).toFixed(2)} KB`);
      console.log(`Reduction: ${((1 - optimizedSize / originalSize) * 100).toFixed(2)}%`);
    } catch (err) {
      console.error(`Error processing ${imageName}:`, err);
    }
  }
  
  console.log('\nClosing ImagePool...');
  await pool.close();
  console.log('Done!');
}

main().catch(console.error);
