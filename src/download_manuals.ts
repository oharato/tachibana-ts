import axios from 'axios';
import fs from 'fs';
import path from 'path';
// @ts-ignore
import * as pdfImport from 'pdf-parse';
const pdfModule = pdfImport as any;

import { CONFIG } from './config';

const MANUALS_DIR = path.resolve(process.cwd(), 'manuals');
const HTML_PATH = path.resolve(process.cwd(), CONFIG.CACHE_FILE);
const BASE_URL = 'https://www.e-shiten.jp/e_api/';

function extractPdfUrlsFromHtml(): string[] {
    if (!fs.existsSync(HTML_PATH)) {
        console.warn('target.html not found, using default URL list.');
        return [
            'https://www.e-shiten.jp/e_api/api_overview_v4r7.pdf',
            'https://www.e-shiten.jp/e_api/api_request_if_v4r7.pdf',
            'https://www.e-shiten.jp/e_api/api_request_if_master_v4r5.pdf'
        ];
    }

    const content = fs.readFileSync(HTML_PATH, 'utf-8');
    const urls: Set<string> = new Set();
    
    // Regex to match .pdf filenames in href or window.open
    // Matches: 'foo.pdf', "foo.pdf" inside strings
    const regex = /['"]([^'"]+\.pdf)['"]/gi;
    let match;
    
    while ((match = regex.exec(content)) !== null) {
        const filename = match[1];
        // Ensure it's a simple filename or relative path, construct full URL
        if (!filename.startsWith('http')) {
            urls.add(BASE_URL + filename);
        } else {
            urls.add(filename);
        }
    }

    const list = Array.from(urls);
    console.log('Extracted PDF URLs:', list);
    return list;
}

const PDF_URLS = extractPdfUrlsFromHtml();

async function ensureDir(dir: string) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

async function downloadPdf(url: string, destPath: string) {
    console.log(`Downloading ${url}...`);
    const response = await axios({
        method: 'GET',
        url: url,
        responseType: 'arraybuffer'
    });
    fs.writeFileSync(destPath, response.data);
    console.log(`Saved to ${destPath}`);
    return response.data;
}

async function convertToMarkdown(pdfBuffer: Buffer, parsedPath: string) {
    console.log(`Parsing PDF...`);
    
    // Handle ESM/CJS default export mismatch for mehmet-kozan/pdf-parse
    const PDFParse = pdfModule.PDFParse || (pdfModule.default && pdfModule.default.PDFParse);
    
    if (!PDFParse) {
        console.error('PDFParse class not found in module:', pdfModule);
        throw new Error('PDFParse class not found');
    }

    // @ts-ignore
    const parser = new PDFParse({ data: pdfBuffer });
    const textResult = await parser.getText();
    const infoResult = await parser.getInfo();
    
    // Extract images
    let imageSection = '\n## Extracted Images\n';
    try {
        const imagesDir = path.join(path.dirname(parsedPath), 'images');
        if (!fs.existsSync(imagesDir)) {
            fs.mkdirSync(imagesDir, { recursive: true });
        }
        
        const pdfName = path.basename(parsedPath, '.pdf');
        // @ts-ignore
        const imageResult = await parser.getImage();
        
        if (imageResult && imageResult.pages) {
            // @ts-ignore
            imageResult.pages.forEach(page => {
                 // @ts-ignore
                page.images.forEach((img, idx) => {
                    const imgName = `${pdfName}_p${page.pageNumber}_${idx}.png`;
                    const imgPath = path.join(imagesDir, imgName);
                    // img.data is Uint8Array (or Buffer?), write it
                    try {
                        fs.writeFileSync(imgPath, Buffer.from(img.data));
                        imageSection += `![Page ${page.pageNumber} Image ${idx}](./images/${imgName})\n`;
                    } catch (err) {
                        console.error(`Failed to save image ${imgName}:`, err);
                    }
                });
            });
        }
    } catch (e) {
        console.warn('Image extraction failed or not supported:', e);
        imageSection += '\n(Image extraction failed)\n';
    }

    const mdContent = `
# Source: ${parsedPath}
# Pages: ${infoResult.total}
# Info: ${JSON.stringify(infoResult.info || {}, null, 2)}

${textResult.text}

${imageSection}
    `;

    const mdPath = parsedPath.replace('.pdf', '.md');
    fs.writeFileSync(mdPath, mdContent);
    console.log(`Saved Markdown to ${mdPath}`);
}

async function main() {
    await ensureDir(MANUALS_DIR);

    for (const url of PDF_URLS) {
        try {
            const fileName = path.basename(url);
            const destPath = path.join(MANUALS_DIR, fileName);
            
            const pdfData = await downloadPdf(url, destPath);
            await convertToMarkdown(pdfData, destPath);
        } catch (error) {
            console.error(`Error processing ${url}:`, error);
        }
    }
}

main().catch(console.error);
