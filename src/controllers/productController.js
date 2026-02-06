import Product from "../models/Products.js";

export const getProducts = async (req, res) => {
  const { keyword } = req.query;

  const products = await Product.find({
    name: { $regex: keyword || "", $options: "i" },
  });

  res.json(products);
};
