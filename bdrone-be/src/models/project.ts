import { Schema, model } from "mongoose";

const schema = new Schema({
    name: String,
    description: String,
    image: String
}, { timestamps: true })

export const ProjectModel = model("Project", schema)