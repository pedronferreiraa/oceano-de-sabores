const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3001;

const DATA_DIR = path.join(__dirname, "data");
const DATA_FILE = path.join(DATA_DIR, "products.json");

// Ensure data directory and file exist
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, "[]", "utf-8");
}

app.use(cors());
app.use(express.json());

function readProducts() {
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  try {
    const data = JSON.parse(raw);
    if (Array.isArray(data)) return data;
    return [];
  } catch {
    return [];
  }
}

function writeProducts(products) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(products, null, 2), "utf-8");
}

// GET /api/products → list all products
app.get("/api/products", (req, res) => {
  const products = readProducts();
  res.json(products);
});

// POST /api/products → create product
app.post("/api/products", (req, res) => {
  const products = readProducts();
  const id = Date.now().toString();

  const {
    name,
    category,
    subcategory,
    description,
    price,
    image,
    featured = false,
    unit,
  } = req.body || {};

  if (!name || !category || !subcategory || !description || price == null || !unit) {
    return res.status(400).json({ message: "Campos obrigatórios faltando." });
  }

  const product = {
    id,
    name,
    category,
    subcategory,
    description,
    price: Number(price),
    image: image || "",
    featured: Boolean(featured),
    unit,
  };

  products.push(product);
  writeProducts(products);

  res.status(201).json(product);
});

// PUT /api/products/:id → update product
app.put("/api/products/:id", (req, res) => {
  const products = readProducts();
  const { id } = req.params;
  const index = products.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Produto não encontrado." });
  }

  const current = products[index];
  const updates = req.body || {};

  const updated = {
    ...current,
    ...updates,
    id: current.id,
    price:
      updates.price !== undefined && updates.price !== null
        ? Number(updates.price)
        : current.price,
    featured:
      updates.featured !== undefined
        ? Boolean(updates.featured)
        : current.featured,
  };

  products[index] = updated;
  writeProducts(products);

  res.json(updated);
});

// DELETE /api/products/:id → delete product
app.delete("/api/products/:id", (req, res) => {
  const products = readProducts();
  const { id } = req.params;

  const exists = products.some((p) => p.id === id);
  if (!exists) {
    return res.status(404).json({ message: "Produto não encontrado." });
  }

  const filtered = products.filter((p) => p.id !== id);
  writeProducts(filtered);

  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});

