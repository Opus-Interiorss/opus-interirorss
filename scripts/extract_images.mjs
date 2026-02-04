
import fs from 'fs';
import path from 'path';
import { exportImages } from 'pdf-export-images';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PUBLIC_DIR = path.join(__dirname, '../public');
const PROJECTS_DIR = path.join(PUBLIC_DIR, 'projects');
const DATA_DIR = path.join(__dirname, '../src/data');

// Ensure directories exist
if (!fs.existsSync(PROJECTS_DIR)) fs.mkdirSync(PROJECTS_DIR, { recursive: true });
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

async function processPdfs() {
    const files = fs.readdirSync(PUBLIC_DIR);
    const pdfs = files.filter(file => file.toLowerCase().endsWith('.pdf'));

    const projects = [];

    for (const pdf of pdfs) {
        const pdfName = path.parse(pdf).name;
        // Create a safe directory name (slug)
        const projectSlug = pdfName.replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const projectPath = path.join(PROJECTS_DIR, projectSlug);

        // Clean up existing project dir if it exists to avoid duplicates
        if (fs.existsSync(projectPath)) {
            fs.rmSync(projectPath, { recursive: true, force: true });
        }
        fs.mkdirSync(projectPath, { recursive: true });

        console.log(`Processing ${pdf}...`);

        try {
            const pdfPath = path.join(PUBLIC_DIR, pdf);

            try {
                await exportImages(pdfPath, projectPath);
            } catch (e) {
                console.warn(`Warning: exportImages threw error for ${pdf}, checking if files exist...`);
            }

            // Now rename them to match the requirement: {pdf_name}_image{XX}
            // Check for files even if error occurred
            let extractedFiles = fs.readdirSync(projectPath).filter(f => f.endsWith('.png') || f.endsWith('.jpg'));

            if (extractedFiles.length === 0) {
                console.error(`No images found for ${pdf} after extraction attempt.`);
                continue;
            }

            const projectImages = [];

            // Sort to ensure order
            extractedFiles.sort((a, b) => {
                // extract all numbers
                const numsA = a.match(/\d+/g)?.map(Number) || [0];
                const numsB = b.match(/\d+/g)?.map(Number) || [0];

                if (numsA[0] !== numsB[0]) return numsA[0] - numsB[0];
                return (numsA[1] || 0) - (numsB[1] || 0);
            });

            for (let i = 0; i < extractedFiles.length; i++) {
                const oldName = extractedFiles[i];
                const ext = path.extname(oldName);
                // Requirement: ending name as image01. 
                const suffix = String(i + 1).padStart(2, '0');
                const newName = `${pdfName}_image${suffix}${ext}`;

                // Avoid renaming if same (idempotent)
                if (oldName !== newName) {
                    fs.renameSync(path.join(projectPath, oldName), path.join(projectPath, newName));
                }

                // Path relative to public for the app
                projectImages.push(`/projects/${projectSlug}/${newName}`);
            }

            // Format Title
            let title = pdfName;
            title = title.replace(/\.pdf/gi, '');
            title = title.replace(/[-_]\d{6,}[-_]?\d*/g, ''); // remove timestamps
            title = title.replace(/[-_]/g, ' ');
            title = title.replace(/\s+/g, ' ').trim();

            if (projectImages.length > 0) {
                projects.push({
                    id: projectSlug,
                    title: title,
                    category: 'Full Home',
                    coverImage: projectImages[0],
                    images: projectImages
                });
            }

            console.log(`Finished ${pdf}: ${projectImages.length} images.`);

        } catch (err) {
            console.error(`Error processing ${pdf}:`, err);
        }
    }

    // Write projects.json
    const jsonPath = path.join(DATA_DIR, 'projects.json');
    fs.writeFileSync(jsonPath, JSON.stringify(projects, null, 2));
    console.log(`Wrote projects data to ${jsonPath}`);
}

processPdfs().catch(console.error);
