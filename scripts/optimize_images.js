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
        const tempPath = filePath + '.tmp';
        const metadata = await sharp(filePath).metadata();

        // Skip if already optimized (checked by breadth/size logic or explicit flag if we had one)
        // For now, we mainly check if it's huge or strictly wider than target
        if (metadata.width <= MAX_WIDTH && metadata.size < 500 * 1024) {
            // console.log(`Skipping fast/small image: ${filePath}`);
            return;
        }

        console.log(`Optimizing: ${filePath} (${Math.round(metadata.size / 1024)}KB) -> Resizing to width ${MAX_WIDTH}...`);

        await sharp(filePath)
            .resize({ width: MAX_WIDTH, withoutEnlargement: true })
            .jpeg({ quality: QUALITY, mozjpeg: true }) // Convert everything to efficient JPEG or keep format
            .toFile(tempPath);

        // Optionally preserve original extension format if transparency is needed, 
        // but for project photos usually JPEG is best. 
        // However, if input is PNG with transparency, we should stick to PNG or WebP.
        // Let's stick to original format but optimized.

        // Actually, let's re-do to respect format
        /*
        let pipeline = sharp(filePath).resize({ width: MAX_WIDTH, withoutEnlargement: true });
        
        if (path.extname(filePath).toLowerCase() === '.png') {
            await pipeline.png({ quality: QUALITY, compressionLevel: 8, palette: true }).toFile(tempPath);
        } else {
            await pipeline.jpeg({ quality: QUALITY, mozjpeg: true }).toFile(tempPath);
        }
        */

        // Simpler approach: Dynamic format based on input
        // output info
        const info = await sharp(filePath)
            .resize({ width: MAX_WIDTH, withoutEnlargement: true })
            .toBuffer({ resolveWithObject: true });

        // Write buffer back
        fs.writeFileSync(filePath, info.data);

        // Remove temp if we used it, but here we wrote directly back (dangerous if fail? safely buffer first)
        console.log(`Done: ${filePath} -> ${Math.round(info.info.size / 1024)}KB`);

    } catch (err) {
        console.error(`Error optimizing ${filePath}:`, err);
    }
}

console.log('Starting image optimization...');
processDirectory(PROJECTS_DIR).then(() => {
    console.log('Image optimization complete!');
});
