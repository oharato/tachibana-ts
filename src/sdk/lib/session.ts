import fs from 'fs';
import path from 'path';

export interface TachibanaSessionData {
    requestUrl: string;
    masterUrl: string;
    priceUrl: string;
    eventUrl: string;
    p_no: number;
    lastLogin: string;
    lastUpdateInformWebDocument?: string;
    lastUpdateInformAPISpecFunction?: string;
}

export class SessionManager {
    private filePath: string;

    constructor(filePath?: string) {
        if (filePath) {
            this.filePath = filePath;
        } else {
            // Default to ~/.tachibana-session.json
             const homeDir = process.env.HOME || process.env.USERPROFILE || '.';
             this.filePath = path.join(homeDir, '.tachibana-session.json');
        }
    }

    public async load(): Promise<TachibanaSessionData | null> {
        try {
            if (!fs.existsSync(this.filePath)) {
                return null;
            }
            const data = await fs.promises.readFile(this.filePath, 'utf-8');
            return JSON.parse(data) as TachibanaSessionData;
        } catch (error) {
            console.error('Failed to load session:', error);
            return null;
        }
    }

    public async save(data: TachibanaSessionData): Promise<void> {
        try {
            await fs.promises.writeFile(this.filePath, JSON.stringify(data, null, 2), 'utf-8');
        } catch (error) {
           console.error('Failed to save session:', error);
        }
    }

    public delete(): void {
        try {
            if (fs.existsSync(this.filePath)) {
                fs.unlinkSync(this.filePath);
            }
        } catch (error) {
            console.error('Failed to delete session:', error);
        }
    }
}
