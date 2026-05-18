import { Schema, model } from "mongoose";

const brandSchema = new Schema({
    name: { type: String, required: true },
    country: { type: String, required: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
    public_id: { type: String, required: true }
}, { timestamps: true });

export default model("Brand", brandSchema);