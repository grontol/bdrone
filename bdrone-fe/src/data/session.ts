class Cls {
    isLogin(): boolean {
        return localStorage.getItem("__xxx_token") !== null
    }
    
    login(token: string) {
        localStorage.setItem("__xxx_token", token)
    }
    
    logout() {
        localStorage.removeItem("__xxx_token")
    }
    
    get token(): string | null {
        return localStorage.getItem("__xxx_token")
    }
}

export const SessionManager = new Cls()