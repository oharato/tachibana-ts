"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SessionManager = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
class SessionManager {
    filePath;
    constructor(filePath) {
        if (filePath) {
            this.filePath = filePath;
        }
        else {
            // Default to ~/.tachibana-session.json
            const homeDir = process.env.HOME || process.env.USERPROFILE || '.';
            this.filePath = path_1.default.join(homeDir, '.tachibana-session.json');
        }
    }
    async load() {
        try {
            if (!fs_1.default.existsSync(this.filePath)) {
                return null;
            }
            const data = await fs_1.default.promises.readFile(this.filePath, 'utf-8');
            return JSON.parse(data);
        }
        catch (error) {
            console.error('Failed to load session:', error);
            return null;
        }
    }
    async save(data) {
        try {
            await fs_1.default.promises.writeFile(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
        }
        catch (error) {
            console.error('Failed to save session:', error);
        }
    }
    delete() {
        try {
            if (fs_1.default.existsSync(this.filePath)) {
                fs_1.default.unlinkSync(this.filePath);
            }
        }
        catch (error) {
            console.error('Failed to delete session:', error);
        }
    }
}
exports.SessionManager = SessionManager;
