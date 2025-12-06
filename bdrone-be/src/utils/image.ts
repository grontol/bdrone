import fs from 'fs';
import { v4 } from 'uuid';

export async function saveBase64Image(base64: string): Promise<string | null> {
    const parts = base64.split(';base64,')
    const ext = parts[0].split("/")[1]
    const base64Image = parts[1]

    const filePath = `${v4()}.${ext}`;

    if (!base64Image) return null
    
    return new Promise((res, rej) => {
        fs.writeFile(`public/${filePath}`, base64Image, { encoding: 'base64' }, (err) => {
            if (err) {
                res(null)
            }
            else {
                res(filePath)
            }
        })
    })
}

export function removeImageIfExists(path: string) {
    if (!path) return
    
    const filePath = `public/${path}`
    if (fs.existsSync(filePath)) {
        fs.rmSync(filePath)
    }
}