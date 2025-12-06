import { ArticleData, ArticleInputData } from "@/types"
import { apiDelete, apiGet, apiPost, apiPut, type ApiResponse } from "./api"

class Api {
    async getAll(): Promise<ApiResponse<ArticleData[]>> {
        return apiGet("article")
    }
    
    async getById(id: string): Promise<ApiResponse<ArticleData | null>> {
        return apiGet(`article/${id}`)
    }
    
    async insert(data: ArticleInputData): Promise<ApiResponse<any>> {
        return apiPost("article", data)
    }
    
    async update(id: string, data: ArticleInputData): Promise<ApiResponse<any>> {
        return apiPut(`article/${id}`, data)
    }
    
    async delete(id: string): Promise<ApiResponse<any>> {
        return apiDelete(`article/${id}`)
    }
}

export const ArticleApi = new Api()