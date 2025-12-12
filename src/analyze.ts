import * as fs from 'fs';
import * as cheerio from 'cheerio';

import { CONFIG } from './config';

const html = fs.readFileSync(CONFIG.CACHE_FILE, 'utf8');
const $ = cheerio.load(html);

// Select the first ordered list
const rootOl = $('body > ol');
const chunks = rootOl.children('li');

console.log(`Found ${chunks.length} chunks.`);
chunks.each((i, el) => {
    console.log(`Chunk ${i + 1}: id=${$(el).attr('id')}, class=${$(el).attr('class')}`);
});
