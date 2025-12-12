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
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const parser_1 = require("./parser");
const DIST_DIR = path.resolve(__dirname, '../../dist');
const OUTPUT_DIR = path.resolve(__dirname, '../../src/sdk');
if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}
function generateJSDoc(param) {
    const lines = [
        '/**',
        ` * ${param.japaneseName}`,
        ` * ${param.description.replace(/\n/g, '\n * ')}`,
        ' */'
    ];
    return lines.join('\n');
}
function generateInterface(clmId, params) {
    if (!params || params.length === 0) {
        return `export interface ${clmId} {}`;
    }
    const lines = [`export interface ${clmId} {`];
    for (const param of params) {
        lines.push(generateJSDoc(param));
        let type = 'string'; // Default
        if (param.type === 'array') {
            if (param.children && param.children.length > 0) {
                // Generate nested inline type or reference?
                // Nested inline for simplicity
                const childFields = param.children.map(c => {
                    return `${generateJSDoc(c)}\n${c.name}: string;`;
                }).join('\n');
                type = `{\n${childFields}\n}[]`;
            }
            else {
                type = 'any[]';
            }
        }
        lines.push(`${param.name}: ${type};`);
    }
    lines.push('}');
    return lines.join('\n');
}
function toMethodName(endpoint) {
    // CLMAuthLoginRequest -> authLogin
    if (!endpoint.request || !endpoint.request.clmId)
        return 'unknownMethod';
    let name = endpoint.request.clmId;
    // Remove common prefixes
    name = name.replace(/^CLM/, '');
    // Remove suffix 'Request' if present
    name = name.replace(/Request$/, '');
    // CAMEL CASE
    return name.charAt(0).toLowerCase() + name.slice(1);
}
function generateClient(endpoints) {
    const imports = Array.from(new Set(endpoints
        .flatMap(e => [e.request?.clmId, e.response?.clmId])
        .filter((id) => !!id))).join(', ');
    const methods = endpoints.map(e => {
        if (!e.request || !e.response)
            return '';
        const methodName = toMethodName(e);
        const reqType = e.request.clmId;
        const resType = e.response.clmId;
        // Determine URL base
        let urlType = 'Unknown';
        if (e.category === 'Auth')
            urlType = 'this.authUrl';
        if (e.category === 'Request')
            urlType = 'this.requestUrl';
        if (e.category === 'Master')
            urlType = 'this.masterUrl';
        if (e.category === 'Price')
            urlType = 'this.priceUrl';
        const summary = `/**
     * ${e.name}
     * Category: ${e.category}
     */`;
        return `${summary}
    async ${methodName}(req: ${reqType}): Promise<${resType}> {
        const url = ${urlType};
        if (!url) throw new Error("URL for category ${e.category} is not set. Please login first or set it manually.");
        
        // Helper to format date: yyyy.mm.dd-hh:mn:ss.ttt
        const now = new Date();
        const yyyy = now.getFullYear();
        const mm = String(now.getMonth() + 1).padStart(2, '0');
        const dd = String(now.getDate()).padStart(2, '0');
        const hh = String(now.getHours()).padStart(2, '0');
        const mn = String(now.getMinutes()).padStart(2, '0');
        const ss = String(now.getSeconds()).padStart(2, '0');
        const ttt = String(now.getMilliseconds()).padStart(3, '0');
        const p_sd_date = \`\${yyyy}.\${mm}.\${dd}-\${hh}:\${mn}:\${ss}.\${ttt}\`;

        // Construct full request object
        const fullReq = {
            // @ts-ignore
            ...req,
            p_no: '1', // Fixed to 1 or increment? Example shows 1. Using 1 for now.
            p_sd_date: p_sd_date
        };

        const jsonStr = JSON.stringify(fullReq);
        
        const response = await this.client.get(url, {
             params: jsonStr,
             paramsSerializer: (params) => {
                 return params as unknown as string; 
             },
             responseType: 'arraybuffer'
        });
        
        // Decode Shift_JIS
        const decoded = iconv.decode(Buffer.from(response.data), 'Shift_JIS');
        const parsed = JSON.parse(decoded);
        return this.mapResponse(parsed);
    }`;
    }).join('\n\n');
    return `import axios, { AxiosInstance } from 'axios';
import * as iconv from 'iconv-lite';
import { ${imports} } from './types';

export class TachibanaClient {
    private client: AxiosInstance;
    
    // Virtual URLs from Login Response
    private authUrl: string = 'https://kabuka.e-shiten.jp/e_api_v4r8/auth/'; // Default v4r8
    private requestUrl: string = '';
    private masterUrl: string = '';
    private priceUrl: string = '';
    private eventUrl: string = '';

    constructor(baseURL?: string) {
        if (baseURL) this.authUrl = baseURL;
        this.client = axios.create();
    }

    setVirtualUrls(urls: { request: string, master: string, price: string, event: string }) {
        this.requestUrl = urls.request;
        this.masterUrl = urls.master;
        this.priceUrl = urls.price;
        this.eventUrl = urls.event;
    }

    private mapResponse(res: any): any {
        // Known minified key mappings based on observation
        const MAPPING: { [key: string]: string } = {
            '287': 'sResultCode',
            '334': 'sCLMID',
            '375': 'sZyoutoekiKazeiC',
            '377': 'sSecondPasswordOmit',
            '424': 'sSogoKouzaKubun',
            '430': 'sHogoAdukariKouzaKubun',
            '493': 'sFurikaeKouzaKubun',
            '519': 'sGaikokuKouzaKubun',
            '549': 'sLastLoginDate',
            '551': 'sMRFKouzaKubun',
            '552': 'sTokuteiKouzaKubunGenbutu',
            '688': 'sWarningCode', // or detailed error? 
            '689': 'sWarningText', // or detailed error text?
            '696': 'sTokuteiKouzaKubunSinyou',
            '700': 'sTokuteiKouzaKubunTousin',
            '721': 'sTokuteiHaitouKouzaKubun',
            '736': 'sTokuteiKanriKouzaKubun',
            '817': 'sSinyouKouzaKubun',
            '819': 'sSakopKouzaKubun',
            '820': 'sMMFKouzaKubun',
            '821': 'sTyukokufKouzaKubun',
            '822': 'sKawaseKouzaKubun',
            '835': 'sHikazeiKouzaKubun',
            '868': 'sUrlEvent',
            '869': 'sUrlEventWebSocket',
            '870': 'sUrlMaster',
            '871': 'sUrlPrice',
            '872': 'sUrlRequest',
            '928': 'sKinsyouhouMidokuFlg'
        };

        const mapped: any = { ...res };
        for (const [key, val] of Object.entries(res)) {
             if (MAPPING[key]) {
                 mapped[MAPPING[key]] = val;
             }
        }
        return mapped;
    }

${methods}
}
`;
}
function main() {
    const files = fs.readdirSync(DIST_DIR).filter(f => f.startsWith('ComT') && f.endsWith('.md'));
    const endpoints = [];
    for (const f of files) {
        endpoints.push(...(0, parser_1.parseFile)(path.join(DIST_DIR, f)));
    }
    // Filter valid endpoints
    const validEndpoints = endpoints.filter(e => e.request && e.response && e.request.clmId && e.response.clmId);
    // Generate Types
    const typeDefinitions = [];
    validEndpoints.forEach(e => {
        if (e.request && e.request.clmId) {
            typeDefinitions.push(generateInterface(e.request.clmId, e.request.parameters));
        }
        if (e.response && e.response.clmId) {
            typeDefinitions.push(generateInterface(e.response.clmId, e.response.parameters));
        }
    });
    // Deduplicate interfaces (Login request might appear in examples? No just logic).
    // Actually, deduplicate by name just in case.
    const uniqueTypes = new Map();
    // Simple regex or just use ClmMaps
    // Re-generate using map to ensure uniqueness
    const typeMap = new Map();
    validEndpoints.forEach(e => {
        if (e.request?.clmId)
            typeMap.set(e.request.clmId, generateInterface(e.request.clmId, e.request.parameters));
        if (e.response?.clmId)
            typeMap.set(e.response.clmId, generateInterface(e.response.clmId, e.response.parameters));
    });
    fs.writeFileSync(path.join(OUTPUT_DIR, 'types.ts'), Array.from(typeMap.values()).join('\n\n'));
    console.log(`Generated ${path.join(OUTPUT_DIR, 'types.ts')}`);
    // Generate Client
    const clientCode = generateClient(validEndpoints);
    fs.writeFileSync(path.join(OUTPUT_DIR, 'client.ts'), clientCode);
    console.log(`Generated ${path.join(OUTPUT_DIR, 'client.ts')}`);
}
main();
