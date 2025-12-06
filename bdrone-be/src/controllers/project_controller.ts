import { ProjectModel } from "@/models/project";
import { removeImageIfExists, saveBase64Image } from "@/utils/image";
import { doError, doSuccess } from "@/utils/response";
import { Request, Response } from "express";
import { z } from "zod";

const projectPayload = z.object({
    name: z.string(),
    description: z.string(),
    image: z.string(),
})

export function makeProjectController() {
    return {
        async index(_: Request, res: Response) {
            const projects = await ProjectModel.find({})
            
            doSuccess(res, projects)
        },
        
        async show(req: Request, res: Response) {
            const id = req.params['id']
            const project = await ProjectModel.findOne({ _id: id })
            
            doSuccess(res, project)
        },
        
        async insert(req: Request, res: Response) {
            const p = projectPayload.safeParse(req.body)
            
            if (!p.success) {
                doError(res, p.error.message)
                return
            }

            const data = {
                name: p.data.name,
                description: p.data.description,
                image: "",
            }
            
            if (p.data.image) {
                const imagePath = await saveBase64Image(p.data.image)
                data.image = imagePath ?? ""
            }
            
            await ProjectModel.insertOne(data)
            
            doSuccess(res, "OK")
        },
        
        async update(req: Request, res: Response) {
            const id = req.params['id']
            const p = projectPayload.safeParse(req.body)
            
            if (!p.success) {
                doError(res, p.error.message)
                return
            }
            
            const data = {
                name: p.data.name,
                description: p.data.description,
                image: undefined as string | undefined,
            }
            
            if (p.data.image) {
                const old = await ProjectModel.findOne({ _id: id })
                removeImageIfExists(old?.image ?? "")
                
                const imagePath = await saveBase64Image(p.data.image)
                data.image = imagePath ?? ""
            }
            
            await ProjectModel.updateOne({ _id: id }, { $set: data })
            
            doSuccess(res, "OK")
        },
        
        async delete(req: Request, res: Response) {
            const id = req.params['id']
            
            const old = await ProjectModel.findOne({ _id: id })
            removeImageIfExists(old?.image ?? "")
            
            await ProjectModel.deleteOne({ _id: id })
            
            doSuccess(res, "OK")
        }
    }
}