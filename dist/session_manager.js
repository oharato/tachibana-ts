"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadSession = loadSession;
exports.saveSession = saveSession;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const CACHE_DIR = path_1.default.resolve(process.cwd(), '.cache');
const SESSION_FILE = path_1.default.join(CACHE_DIR, 'session.json');
function loadSession() {
    if (fs_1.default.existsSync(SESSION_FILE)) {
        try {
            const data = fs_1.default.readFileSync(SESSION_FILE, 'utf-8');
            return JSON.parse(data);
        }
        catch (e) {
            console.error('Failed to load session:', e);
            return null;
        }
    }
    return null;
}
function saveSession(data) {
    try {
        if (!fs_1.default.existsSync(CACHE_DIR)) {
            fs_1.default.mkdirSync(CACHE_DIR, { recursive: true });
        }
        fs_1.default.writeFileSync(SESSION_FILE, JSON.stringify(data, null, 2));
        console.log(`Session saved to ${SESSION_FILE}`);
    }
    catch (e) {
        console.error('Failed to save session:', e);
    }
}
