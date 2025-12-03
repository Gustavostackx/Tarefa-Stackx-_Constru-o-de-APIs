import { readJSON, writeJSON } from "../utils/file.js";

const DB_PATH = "./src/data/products.json";

export async function createProduct(req, res) {
  try {
    const { name, price } = req.body;

    const products = await readJSON(DB_PATH);

    const newProduct = {
      id: products.length > 0 ? products[products.length - 1].id + 1 : 1,
      name,
      price,
    };

    products.push(newProduct);
    await writeJSON(DB_PATH, products);

    return res.status(201).json(newProduct);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

export async function getAllProducts(req, res) {
  try {
    const products = await readJSON(DB_PATH);
    return res.json(products);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

export async function getProductById(req, res) {
  try {
    const { id } = req.params;
    const products = await readJSON(DB_PATH);

    const product = products.find((p) => p.id === Number(id));

    if (!product) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    return res.json(product);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

export async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { name, price } = req.body;

    const products = await readJSON(DB_PATH);
    const index = products.findIndex((p) => p.id === Number(id));

    if (index === -1) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    products[index] = { ...products[index], name, price };
    await writeJSON(DB_PATH, products);

    return res.json(products[index]);
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}

export async function deleteProduct(req, res) {
  try {
    const { id } = req.params;

    let products = await readJSON(DB_PATH);
    const exists = products.some((p) => p.id === Number(id));

    if (!exists) {
      return res.status(404).json({ message: "Produto não encontrado" });
    }

    products = products.filter((p) => p.id !== Number(id));
    await writeJSON(DB_PATH, products);

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
}
