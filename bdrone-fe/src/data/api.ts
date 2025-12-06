import { SessionManager } from "./session"

export type ApiResponse<T = any> = {
    message: string
    status: string
    code: number
} & ({
    success: true
    data: T
} | {
    success: false
})

const baseUrl = "http://localhost:8888/"
const baseUrlApi = `${baseUrl}api/`

function getUrl(path: string) {
    return new URL(path, baseUrlApi).href
}

export async function apiGet<T>(path: string): Promise<ApiResponse<T>> {
    const url = getUrl(path)
    
    const res = await fetch(url, {
        method: "GET",
        headers: getHeaders()
    })
    
    const json = await res.json()
    console.log("[GET]", url)
    console.log("Response:", json)
    return json
}

export async function apiPost<T>(path: string, payload: any): Promise<ApiResponse<T>> {
    const url = getUrl(path)
    
    const res = await fetch(url, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(payload),
    })
    
    const json = await res.json()
    console.log("[POST]", url)
    console.log("Payload:", payload)
    console.log("Response:", json)
    return json
}

export async function apiPut<T>(path: string, payload: any): Promise<ApiResponse<T>> {
    const url = getUrl(path)
    
    const res = await fetch(url, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(payload),
    })
    
    const json = await res.json()
    console.log("[PUT]", url)
    console.log("Payload:", payload)
    console.log("Response:", json)
    return json
}

export async function apiDelete<T>(path: string, payload?: any): Promise<ApiResponse<T>> {
    const url = getUrl(path)
    
    const res = await fetch(url, {
        method: "DELETE",
        headers: getHeaders(),
        body: payload === undefined ? undefined : JSON.stringify(payload),
    })
    
    const json = await res.json()
    console.log("[DELETE]", url)
    if (payload) {
        console.log("Payload:", payload)
    }
    console.log("Response:", json)
    return json
}

function getHeaders() {
    const header: HeadersInit = {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
    }
    
    const token = SessionManager.token
    
    if (token) {
        header['Authorization'] = `Bearer ${token}`
    }
    
    return header
}

export function imageUrl(file: string) {
    return `${baseUrl}${file}`
}