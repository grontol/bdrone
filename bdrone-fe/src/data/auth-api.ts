import { apiPost, type ApiResponse } from "./api"

class Api {
    async login(username: string, password: string): Promise<ApiResponse<{ token: string }>> {
        return apiPost("auth/login", {
            username,
            password
        })
    }
    
    async resetPassword(password: string): Promise<ApiResponse<any>> {
        return apiPost("auth/reset_password", {
            password
        })
    }
}

export const AuthApi = new Api()