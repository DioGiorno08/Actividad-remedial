import productModel from "../models/products.js";
import { cloudinary } from "../utils/cloudinaryConfig.js";

const productController = {};

// Obtener todos los productos
productController.getAllProducts = async (req, res) => {
    try {
        const products = await productModel.find();
        return res.status(200).json(products);
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Insertar nuevo producto con imagen
productController.insertProduct = async (req, res) => {
    try {
        const { name, category, brand, price } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: "Image is required" });
        }

        const newProduct = new productModel({
            name,
            category,
            brand,
            price,
            image: req.file.path,
            public_id: req.file.filename,
        });

        await newProduct.save();
        return res.status(201).json({ message: "Product saved successfully", data: newProduct });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Actualizar producto incluyendo su imagen
productController.updateProduct = async (req, res) => {
    try {
        const { name, category, brand, price } = req.body;
        const productFound = await productModel.findById(req.params.id);

        if (!productFound) {
            return res.status(404).json({ message: "Product not found" });
        }

        const updatedData = { name, category, brand, price };

        if (req.file) {
            // Elimina la imagen vieja de Cloudinary
            await cloudinary.uploader.destroy(productFound.public_id);
            // Guarda los datos de la nueva imagen
            updatedData.image = req.file.path;
            updatedData.public_id = req.file.filename;
        }

        const updatedProduct = await productModel.findByIdAndUpdate(
            req.params.id,
            updatedData,
            { new: true }
        );

        return res.status(200).json({ message: "Product updated successfully", data: updatedProduct });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

// Eliminar producto y su imagen en Cloudinary
productController.deleteProduct = async (req, res) => {
    try {
        const productFound = await productModel.findById(req.params.id);
        if (!productFound) {
            return res.status(404).json({ message: "Product not found" });
        }

        // Lo borra de Cloudinary usando su public_id
        await cloudinary.uploader.destroy(productFound.public_id);
        // Lo borra de MongoDB
        await productModel.findByIdAndDelete(req.params.id);

        return res.status(200).json({ message: "Product and image deleted successfully" });
    } catch (error) {
        console.error("error: " + error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

export default productController;