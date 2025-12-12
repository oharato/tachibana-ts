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
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseFile = parseFile;
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const DIST_DIR = path.resolve(__dirname, '../../dist');
function parseMarkdownTable(lines) {
    const params = [];
    let lastParent = null;
    // Table format: | name | jap | desc |
    // Skip header and separator
    let startIndex = 0;
    for (let i = 0; i < lines.length; i++) {
        if (lines[i].includes('| --- |')) {
            startIndex = i + 1;
            break;
        }
    }
    for (let i = startIndex; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line.startsWith('|'))
            break;
        const rawParts = line.split('|');
        // rawParts[0] is usually empty matching definition `| name | ...` -> ['', ' name ', ...]
        // We want the name text.
        if (rawParts.length < 4)
            continue;
        const namePart = rawParts[1]; // Keep whitespace for nesting check
        let trimmedName = namePart.trim();
        const japaneseName = rawParts[2].trim();
        const description = rawParts.slice(3).join('|').trim(); // Handle pipes in desc
        if (!trimmedName)
            continue;
        // Sanitize name: remove markdown escapes (\_) and handle invalid chars
        trimmedName = trimmedName.replace(/\\_/g, '_').replace(/[:]/g, '');
        const isNested = namePart.startsWith(' ') || namePart.startsWith('　');
        const param = {
            name: trimmedName,
            japaneseName: japaneseName,
            description: description,
            type: 'string', // Default
            required: true
        };
        // Heuristic for array/object types
        if (trimmedName.startsWith('a')) {
            param.type = 'array';
        }
        if (isNested && lastParent) {
            if (!lastParent.children)
                lastParent.children = [];
            lastParent.children.push(param);
        }
        else {
            params.push(param);
            // If this is an array or object container, it becomes the last parent
            // But usually only arrays ('aPrefix') contain children in this doc style
            if (trimmedName.startsWith('a')) {
                lastParent = param;
            }
            else {
                lastParent = null; // Reset if standard field
            }
        }
    }
    return params;
}
function determineCategory(clmId) {
    if (clmId.startsWith('CLMAuth'))
        return 'Auth';
    if (clmId.startsWith('CLMKabu'))
        return 'Request';
    if (clmId.startsWith('CLMGenbutu'))
        return 'Request';
    if (clmId.startsWith('CLMShinyou'))
        return 'Request';
    if (clmId.startsWith('CLMMaster'))
        return 'Master';
    if (clmId.startsWith('CLMPrice'))
        return 'Price';
    return 'Request'; // Default fallback
}
function parseFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const lines = content.split('\n');
    const endpoints = [];
    let currentEndpoint = null;
    let currentSection = 'None';
    let codeBlockBuffer = [];
    let inCodeBlock = false;
    let inTable = false;
    let tableBuffer = [];
    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (line.startsWith('## ')) {
            // New Endpoint
            if (currentEndpoint) {
                endpoints.push(currentEndpoint);
            }
            currentEndpoint = {
                name: line.replace('## ', '').trim(),
                category: 'Unknown'
            };
            currentSection = 'None';
            continue;
        }
        if (!currentEndpoint)
            continue;
        if (line.startsWith('### 要求')) {
            currentSection = 'Request';
            continue;
        }
        if (line.startsWith('### 応答')) {
            currentSection = 'Response';
            continue;
        }
        // Code Block Handling (JSON)
        if (line.trim().startsWith('```')) {
            if (inCodeBlock) {
                // End of block
                inCodeBlock = false;
                try {
                    const jsonStr = codeBlockBuffer.join('\n');
                    // Simple hygiene for JSON that might be loose
                    // Remove keys that are unquoted if necessary (not needed if source is standard JSON)
                    // The source markdown usually has valid JSON or close to it.
                    // Note: ComT3 has comments or unquoted keys sometimes?
                    // "sTategyokuNumber":"999999" -> good.
                    // ComT3 Line 29: sTategyokuNumber:"999999" (missing quotes on key?) => Checking ComT3 content again.
                    // ComT3 Line 29: sTategyokuNumber:"999999" -> Yes, missing quotes on key in some examples.
                    // We need a loose JSON parser or regex extractor for sCLMID.
                    let clmId = '';
                    const match = jsonStr.match(/["']?sCLMID["']?\s*:\s*["']([^"']+)["']/);
                    if (match) {
                        clmId = match[1];
                        if (currentEndpoint.category === 'Unknown') {
                            currentEndpoint.category = determineCategory(clmId);
                        }
                    }
                    if (currentSection === 'Request') {
                        if (!currentEndpoint.request)
                            currentEndpoint.request = { clmId, jsonExample: {}, parameters: [] };
                        currentEndpoint.request.clmId = clmId;
                    }
                    else if (currentSection === 'Response') {
                        if (!currentEndpoint.response)
                            currentEndpoint.response = { clmId, jsonExample: {}, parameters: [] };
                        currentEndpoint.response.clmId = clmId;
                    }
                }
                catch (e) {
                    console.warn(`Failed to parse JSON in ${filePath} for ${currentEndpoint.name}`);
                }
                codeBlockBuffer = [];
            }
            else {
                inCodeBlock = true;
            }
            continue;
        }
        if (inCodeBlock) {
            codeBlockBuffer.push(line);
            continue;
        }
        // Table Handling
        if (line.trim().startsWith('|')) {
            if (!inTable) {
                inTable = true;
                tableBuffer = [];
            }
            tableBuffer.push(line);
        }
        else {
            if (inTable) {
                // End of table
                inTable = false;
                const params = parseMarkdownTable(tableBuffer);
                if (currentSection === 'Request' && currentEndpoint.request) {
                    currentEndpoint.request.parameters = params;
                }
                else if (currentSection === 'Response' && currentEndpoint.response) {
                    currentEndpoint.response.parameters = params;
                }
                tableBuffer = [];
            }
        }
    }
    // Push last one
    if (currentEndpoint) {
        endpoints.push(currentEndpoint);
    }
    return endpoints;
}
// Test runner
if (require.main === module) {
    const files = fs.readdirSync(DIST_DIR).filter(f => f.startsWith('ComT') && f.endsWith('.md'));
    const allEndpoints = [];
    for (const f of files) {
        console.log(`Parsing ${f}...`);
        const eps = parseFile(path.join(DIST_DIR, f));
        allEndpoints.push(...eps);
        // console.log(JSON.stringify(eps, null, 2));
    }
    console.log(`Parsed ${allEndpoints.length} endpoints.`);
    // Debug print Names and IDs
    allEndpoints.forEach(e => {
        console.log(`[${e.category}] ${e.name}: Req=${e.request?.clmId}, Res=${e.response?.clmId}`);
    });
}
