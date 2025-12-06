import { Response } from "express";

export function doSuccess(res: Response, data: any, status = 200) {
    res.status(status).json({
        success: true,
        message: "Success",
        data,
    })
}

export function doError(res: Response, message: string, status = 400) {
    res.status(status).json({
        success: false,
        message,
        data: null,
    })   
}