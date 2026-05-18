import categoryModel from "../models/categories.js";
import { cloudinary } from "../utils/cloudinaryConfig.js";

const categoryController = {};

categoryController.getAllCategories = async (req, res) => {
    try {
        const categories = await categoryModel.find();
        return res.status(200).json(categories);
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

categoryController.insertCategory = async (req, res) => {
    try {
        const { name, description } = req.body;
        if (!req.file) return res.status(400).json({ message: "Image is required" });

        const newCategory = new categoryModel({
            name,
            description,
            image: req.file.path,
            public_id: req.file.filename,
        });

        await newCategory.save();
        return res.status(201).json({ message: "Category saved successfully", data: newCategory });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

categoryController.updateCategory = async (req, res) => {
    try {
        const { name, description } = req.body;
        const categoryFound = await categoryModel.findById(req.params.id);
        if (!categoryFound) return res.status(404).json({ message: "Category not found" });

        const updatedData = { name, description };

        if (req.file) {
            await cloudinary.uploader.destroy(categoryFound.public_id);
            updatedData.image = req.file.path;
            updatedData.public_id = req.file.filename;
        }

        const updatedCategory = await categoryModel.findByIdAndUpdate(req.params.id, updatedData, { new: true });
        return res.status(200).json({ message: "Category updated successfully", data: updatedCategory });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

categoryController.deleteCategory = async (req, res) => {
    try {
        const categoryFound = await categoryModel.findById(req.params.id);
        if (!categoryFound) return res.status(404).json({ message: "Category not found" });

        await cloudinary.uploader.destroy(categoryFound.public_id);
        await categoryModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({ message: "Category and image deleted successfully" });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default categoryController;