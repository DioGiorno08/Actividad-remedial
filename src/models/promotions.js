import { Schema, model } from "mongoose";

const promotionSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    discount: { type: Number, required: true }, 
    expirationDate: { type: Date, required: true },
    image: { type: String, required: true },
    public_id: { type: String, required: true }
}, { timestamps: true });

export default model("Promotion", promotionSchema);