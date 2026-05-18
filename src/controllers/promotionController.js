import promotionModel from "../models/promotions.js";
import { cloudinary } from "../utils/cloudinaryConfig.js";

const promotionController = {};

promotionController.getAllPromotions = async (req, res) => {
    try {
        const promotions = await promotionModel.find();
        return res.status(200).json(promotions);
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

promotionController.insertPromotion = async (req, res) => {
    try {
        const { title, description, discount, expirationDate } = req.body;
        if (!req.file) return res.status(400).json({ message: "Image is required" });

        const newPromotion = new promotionModel({
            title,
            description,
            discount,
            expirationDate,
            image: req.file.path,
            public_id: req.file.filename,
        });

        await newPromotion.save();
        return res.status(201).json({ message: "Promotion saved successfully", data: newPromotion });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

promotionController.updatePromotion = async (req, res) => {
    try {
        const { title, description, discount, expirationDate } = req.body;
        const promotionFound = await promotionModel.findById(req.params.id);
        if (!promotionFound) return res.status(404).json({ message: "Promotion not found" });

        const updatedData = { title, description, discount, expirationDate };

        if (req.file) {
            await cloudinary.uploader.destroy(promotionFound.public_id);
            updatedData.image = req.file.path;
            updatedData.public_id = req.file.filename;
        }

        const updatedPromotion = await promotionModel.findByIdAndUpdate(req.params.id, updatedData, { new: true });
        return res.status(200).json({ message: "Promotion updated successfully", data: updatedPromotion });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

promotionController.deletePromotion = async (req, res) => {
    try {
        const promotionFound = await promotionModel.findById(req.params.id);
        if (!promotionFound) return res.status(404).json({ message: "Promotion not found" });

        await cloudinary.uploader.destroy(promotionFound.public_id);
        await promotionModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({ message: "Promotion and image deleted successfully" });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default promotionController;