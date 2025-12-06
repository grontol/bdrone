import { Schema, model } from "mongoose";

const schema = new Schema({
    username: String,
    password: String,
}, { timestamps: true })

export const UserModel = model("User", schema)