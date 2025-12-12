"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const axios_1 = __importDefault(require("axios"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
// @ts-ignore
const pdfImport = __importStar(require("pdf-parse"));
const pdfModule = pdfImport;
const config_1 = require("./config");
const MANUALS_DIR = path_1.default.resolve(process.cwd(), 'manuals');
const HTML_PATH = path_1.default.resolve(process.cwd(), config_1.CONFIG.CACHE_FILE);
const BASE_URL = 'https://www.e-shiten.jp/e_api/';
function extractPdfUrlsFromHtml() {
    if (!fs_1.default.existsSync(HTML_PATH)) {
        console.warn('target.html not found, using default URL list.');
        return [
            'https://www.e-shiten.jp/e_api/api_overview_v4r7.pdf',
            'https://www.e-shiten.jp/e_api/api_request_if_v4r7.pdf',
            'https://www.e-shiten.jp/e_api/api_request_if_master_v4r5.pdf'
        ];
    }
    const content = fs_1.default.readFileSync(HTML_PATH, 'utf-8');
    const urls = new Set();
    // Regex to match .pdf filenames in href or window.open
    // Matches: 'foo.pdf', "foo.pdf" inside strings
    const regex = /['"]([^'"]+\.pdf)['"]/gi;
    let match;
    while ((match = regex.exec(content)) !== null) {
        const filename = match[1];
        // Ensure it's a simple filename or relative path, construct full URL
        if (!filename.startsWith('http')) {
            urls.add(BASE_URL + filename);
        }
        else {
            urls.add(filename);
        }
    }
    const list = Array.from(urls);
    console.log('Extracted PDF URLs:', list);
    return list;
}
const PDF_URLS = extractPdfUrlsFromHtml();
async function ensureDir(dir) {
    if (!fs_1.default.existsSync(dir)) {
        fs_1.default.mkdirSync(dir, { recursive: true });
    }
}
async function downloadPdf(url, destPath) {
    console.log(`Downloading ${url}...`);
    const response = await (0, axios_1.default)({
        method: 'GET',
        url: url,
        responseType: 'arraybuffer'
    });
    fs_1.default.writeFileSync(destPath, response.data);
    console.log(`Saved to ${destPath}`);
    return response.data;
}
async function convertToMarkdown(pdfBuffer, parsedPath) {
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
        const imagesDir = path_1.default.join(path_1.default.dirname(parsedPath), 'images');
        if (!fs_1.default.existsSync(imagesDir)) {
            fs_1.default.mkdirSync(imagesDir, { recursive: true });
        }
        const pdfName = path_1.default.basename(parsedPath, '.pdf');
        // @ts-ignore
        const imageResult = await parser.getImage();
        if (imageResult && imageResult.pages) {
            // @ts-ignore
            imageResult.pages.forEach(page => {
                // @ts-ignore
                page.images.forEach((img, idx) => {
                    const imgName = `${pdfName}_p${page.pageNumber}_${idx}.png`;
                    const imgPath = path_1.default.join(imagesDir, imgName);
                    // img.data is Uint8Array (or Buffer?), write it
                    try {
                        fs_1.default.writeFileSync(imgPath, Buffer.from(img.data));
                        imageSection += `![Page ${page.pageNumber} Image ${idx}](./images/${imgName})\n`;
                    }
                    catch (err) {
                        console.error(`Failed to save image ${imgName}:`, err);
                    }
                });
            });
        }
    }
    catch (e) {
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
    fs_1.default.writeFileSync(mdPath, mdContent);
    console.log(`Saved Markdown to ${mdPath}`);
}
async function main() {
    await ensureDir(MANUALS_DIR);
    for (const url of PDF_URLS) {
        try {
            const fileName = path_1.default.basename(url);
            const destPath = path_1.default.join(MANUALS_DIR, fileName);
            const pdfData = await downloadPdf(url, destPath);
            await convertToMarkdown(pdfData, destPath);
        }
        catch (error) {
            console.error(`Error processing ${url}:`, error);
        }
    }
}
main().catch(console.error);
