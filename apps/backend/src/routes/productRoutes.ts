import { Router } from "express";

export const productRoutes = Router();

productRoutes.get("/", async (req, res) => {
  const products = await listProducts.execute();
  res.json(products);
});