import fs from 'fs';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PROJECTS_DIR = path.join(__dirname, '../public/projects');
const MAX_WIDTH = 1200; // Good balance for desktop and mobile quality
const QUALITY = 80;

async function processDirectory(directory) {
    try {
        const files = fs.readdirSync(directory);

        for (const file of files) {
            const filePath = path.join(directory, file);
            const stat = fs.statSync(filePath);

            if (stat.isDirectory()) {
                await processDirectory(filePath);
            } else {
                const ext = path.extname(file).toLowerCase();
                if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
                    await optimizeImage(filePath);
                }
            }
        }
    } catch (err) {
        console.error(`Error processing directory ${directory}:`, err);
    }
}

async function optimizeImage(filePath) {
    try {
        const dir = path.dirname(filePath);
        const ext = path.extname(filePath);
        const name = path.basename(filePath, ext);

        // Check if this is already a thumbnail to avoid recursion
        if (name.endsWith('_thumb')) return;

        const thumbPath = path.join(dir, `${name}_thumb${ext}`);

        const metadata = await sharp(filePath).metadata();

        // 1. Optimize Main Image (if not already small/optimized check skipped for simplicity, just re-running ensures consistency)
        // Actually, let's just do thumbnail generation mostly to save time if main is done, 
        // but running resize on main again is safe.
        if (metadata.width > MAX_WIDTH) {
            console.log(`Optimizing Main: ${filePath}`);
            const buffer = await sharp(filePath)
                .resize({ width: MAX_WIDTH, withoutEnlargement: true })
                .toBuffer();
            fs.writeFileSync(filePath, buffer);
        }

        // 2. Generate Thumbnail
        if (!fs.existsSync(thumbPath)) { // Or overwrite? Let's overwrite to be sure
            console.log(`Generating Thumb: ${thumbPath}`);
            const thumbBuffer = await sharp(filePath)
                .resize({ width: 400, withoutEnlargement: true }) // 400px for grid
                .toBuffer();
            fs.writeFileSync(thumbPath, thumbBuffer);
        }

    } catch (err) {
        console.error(`Error optimizing ${filePath}:`, err);
    }
}

console.log('Starting image optimization and thumbnail generation...');
processDirectory(PROJECTS_DIR).then(() => {
    console.log('Image optimization complete!');
});
