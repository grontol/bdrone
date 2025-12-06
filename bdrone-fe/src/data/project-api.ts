import { ProjectData, ProjectInputData } from "@/types"
import { apiDelete, apiGet, apiPost, apiPut, type ApiResponse } from "./api"

class Api {
    async getAll(): Promise<ApiResponse<ProjectData[]>> {
        return apiGet("project")
    }
    
    async getById(id: string): Promise<ApiResponse<ProjectData | null>> {
        return apiGet(`project/${id}`)
    }
    
    async insert(data: ProjectInputData): Promise<ApiResponse<any>> {
        return apiPost("project", data)
    }
    
    async update(id: string, data: ProjectInputData): Promise<ApiResponse<any>> {
        return apiPut(`project/${id}`, data)
    }
    
    async delete(id: string): Promise<ApiResponse<any>> {
        return apiDelete(`project/${id}`)
    }
}

export const ProjectApi = new Api()