import express from "express"
import cors from "cors"
import mongoose from "mongoose"
import { router } from "@/router"

async function run() {
    const app = express()

    app.use(express.static('public'))
    app.use(cors())
    app.use(express.json({ limit: '50mb' }))

    await mongoose.connect("mongodb://127.0.0.1:27017/bdrone")

    app.get("/", (req, res) => {
        res.send("OK")
    })
    
    router(app)

    const port = 8888
    console.log(`Listening on http://localhost:${port}`)
    app.listen(port)
}

run()