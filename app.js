import express from "express";
import productRoutes from "./src/routes/products.js";
import categoryRoutes from "./src/routes/categories.js";
import brandRoutes from "./src/routes/brands.js";
import promotionRoutes from "./src/routes/promotions.js";

const app = express();

// MIDDLEWARES: Procesan los datos antes de que lleguen a las rutas
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Definición de las URLs de la API
app.use("/api/products", productRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/brands", brandRoutes);
app.use("/api/promotions", promotionRoutes);

export default app;