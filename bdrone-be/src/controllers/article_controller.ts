import { ArticleModel } from "@/models/article";
import { removeImageIfExists, saveBase64Image } from "@/utils/image";
import { doError, doSuccess } from "@/utils/response";
import { Request, Response } from "express";
import { z } from "zod";

const articlePayload = z.object({
    title: z.string(),
    content: z.string(),
    image: z.string().optional(),
})

export function makeArticleController() {
    return {
        async index(_: Request, res: Response) {
            const articles = await ArticleModel.find({})
            doSuccess(res, articles)
        },
        
        async show(req: Request, res: Response) {
            const id = req.params['id']
            const article = await ArticleModel.findOne({ _id: id })
            
            doSuccess(res, article)
        },
        
        async insert(req: Request, res: Response) {
            const p = articlePayload.safeParse(req.body)
            
            if (!p.success) {
                doError(res, p.error.message)
                return
            }
            
            const data = {
                title: p.data.title,
                content: p.data.content,
                image: "",
            }
            
            if (p.data.image) {
                const imagePath = await saveBase64Image(p.data.image)
                data.image = imagePath ?? ""
            }
            
            await ArticleModel.insertOne(data)
            
            doSuccess(res, "OK")
        },
        
        async update(req: Request, res: Response) {
            const id = req.params['id']
            const p = articlePayload.safeParse(req.body)
            
            if (!p.success) {
                doError(res, p.error.message)
                return
            }
            
            const data = {
                title: p.data.title,
                content: p.data.content,
                image: undefined as string | undefined,
            }
            
            if (p.data.image) {
                const old = await ArticleModel.findOne({ _id: id })
                removeImageIfExists(old?.image ?? "")
                
                const imagePath = await saveBase64Image(p.data.image)
                data.image = imagePath ?? ""
            }
            
            await ArticleModel.updateOne({ _id: id }, { $set: data})
            
            doSuccess(res, "OK")
        },
        
        async delete(req: Request, res: Response) {
            const id = req.params['id']
            
            const old = await ArticleModel.findOne({ _id: id })
            removeImageIfExists(old?.image ?? "")
            
            await ArticleModel.deleteOne({ _id: id })
            
            doSuccess(res, "OK")
        }
    }
}