import { Schema, model } from "mongoose";

const schema = new Schema({
    title: String,
    content: String,
    image: String
}, { timestamps: true })

export const ArticleModel = model("Article", schema)