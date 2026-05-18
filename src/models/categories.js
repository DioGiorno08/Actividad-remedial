import { Schema, model } from "mongoose";

const categorySchema = new Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    public_id: { type: String, required: true }
}, { timestamps: true });

export default model("Category", categorySchema);