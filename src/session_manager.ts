import fs from 'fs';
import path from 'path';

const CACHE_DIR = path.resolve(process.cwd(), '.cache');
const SESSION_FILE = path.join(CACHE_DIR, 'session.json');

export interface SessionData {
    p_no: string;
    urls: {
        request: string;
        master: string;
        price: string;
        event: string;
    };
}

export function loadSession(): SessionData | null {
    if (fs.existsSync(SESSION_FILE)) {
        try {
            const data = fs.readFileSync(SESSION_FILE, 'utf-8');
            return JSON.parse(data);
        } catch (e) {
            console.error('Failed to load session:', e);
            return null;
        }
    }
    return null;
}

export function saveSession(data: SessionData) {
    try {
        if (!fs.existsSync(CACHE_DIR)) {
            fs.mkdirSync(CACHE_DIR, { recursive: true });
        }
        fs.writeFileSync(SESSION_FILE, JSON.stringify(data, null, 2));
        console.log(`Session saved to ${SESSION_FILE}`);
    } catch (e) {
        console.error('Failed to save session:', e);
    }
}
