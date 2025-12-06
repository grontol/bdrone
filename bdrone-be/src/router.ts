import { makeArticleController } from "@/controllers/article_controller"
import { makeAuthController } from "@/controllers/auth_controller"
import { makeProjectController } from "@/controllers/project_controller"
import { verifyToken } from "@/utils/auth"
import { doError } from "@/utils/response"
import { Express, NextFunction, Request, Response, Router } from "express"

export function router(app: Express) {
    const authController = makeAuthController()
    const projectController = makeProjectController()
    const articleController = makeArticleController()
    
    group(app, "/api", api => {
        group(api, "/auth", r => {
            r.post("/login", authController.login)
            r.post("/reset_password", authMiddleware, authController.resetPassword)
        })
        
        group(api, "/project", r => {
            r.get("/", projectController.index)
            r.get("/:id", projectController.show)
            
            group(r, "/", r => {
                r.post("/", projectController.insert)
                r.put("/:id", projectController.update)
                r.delete("/:id", projectController.delete)
            }, authMiddleware)
        })
        
        group(api, "/article", r => {
            r.get("/", articleController.index)
            r.get("/:id", articleController.show)
            
            group(r, "/", r => {
                r.post("/", articleController.insert)
                r.put("/:id", articleController.update)
                r.delete("/:id", articleController.delete)
            }, authMiddleware)
        })
    })
}

function group(app: Router, path: string, setup: (r: Router) => void, middleware?: (req: Request, res: Response, next: NextFunction) => any) {
    const router = Router()
    
    if (middleware) {
        router.use(middleware)
    }
    
    setup(router)
    app.use(path, router)
}

function authMiddleware(req: Request, res: Response, next: () => void) {
    const auth = req.header("Authorization")
    
    if (!auth) {
        doError(res, "Token harus diset")
        return
    }
    
    const v = verifyToken(auth)
    
    if (!v.success) {
        doError(res, "Token tidak valid")
        return
    }
    
    (req as any).user_id = v.data.id
    
    next()
}