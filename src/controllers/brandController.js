import brandModel from "../models/brands.js";
import { cloudinary } from "../utils/cloudinaryConfig.js";

const brandController = {};

brandController.getAllBrands = async (req, res) => {
    try {
        const brands = await brandModel.find();
        return res.status(200).json(brands);
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

brandController.insertBrand = async (req, res) => {
    try {
        const { name, country, description } = req.body;
        if (!req.file) return res.status(400).json({ message: "Image is required" });

        const newBrand = new brandModel({
            name,
            country,
            description,
            image: req.file.path,
            public_id: req.file.filename,
        });

        await newBrand.save();
        return res.status(201).json({ message: "Brand saved successfully", data: newBrand });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

brandController.updateBrand = async (req, res) => {
    try {
        const { name, country, description } = req.body;
        const brandFound = await brandModel.findById(req.params.id);
        if (!brandFound) return res.status(404).json({ message: "Brand not found" });

        const updatedData = { name, country, description };

        if (req.file) {
            await cloudinary.uploader.destroy(brandFound.public_id);
            updatedData.image = req.file.path;
            updatedData.public_id = req.file.filename;
        }

        const updatedBrand = await brandModel.findByIdAndUpdate(req.params.id, updatedData, { new: true });
        return res.status(200).json({ message: "Brand updated successfully", data: updatedBrand });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

brandController.deleteBrand = async (req, res) => {
    try {
        const brandFound = await brandModel.findById(req.params.id);
        if (!brandFound) return res.status(404).json({ message: "Brand not found" });

        await cloudinary.uploader.destroy(brandFound.public_id);
        await brandModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({ message: "Brand and image deleted successfully" });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default brandController;