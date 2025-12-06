import { ProjectModel } from "@/models/project";
import { UserModel } from "@/models/user";
import { generateToken, hashPassword } from "@/utils/auth";
import { doError, doSuccess } from "@/utils/response";
import { Request, Response } from "express";
import { z } from "zod";

const loginPayload = z.object({
    username: z.string(),
    password: z.string(),
})

const resetPasswordPayload = z.object({
    password: z.string().regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"|,.<>\/?~`])(?!.*\s).{12,30}$/),
})

export function makeAuthController() {
    return {
        async login(req: Request, res: Response) {
            const p = loginPayload.safeParse(req.body)
                        
            if (!p.success) {
                doError(res, p.error.message)
                return
            }
            
            const user = await UserModel.findOne({
                username: p.data.username
            })
            
            if (!user || user.password !== hashPassword(p.data.password)) {
                doError(res, "Username atau password salah")
                return
            }
            
            doSuccess(res, {
                user,
                token: generateToken(user._id.toString()),
            })
        },
        
        async resetPassword(req: Request, res: Response) {
            const p = resetPasswordPayload.safeParse(req.body)
            
            if (!p.success) {
                doError(res, p.error.message)
                return
            }
            
            const id = (req as any).user_id
            
            await UserModel.updateOne({ _id: id }, {$set: {
                password: hashPassword(p.data.password)
            }})
            
            doSuccess(res, "OK")
        }
    }
}