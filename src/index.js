const express = require("express");
const app = express();
const port = 3000;

app.use(express.json()); 

const products = [
  { id: 1, name: "Colgate", price: 150 },
  { id: 2, name: "mat", price: 50 },
  { id: 3, name: "Pencil", price: 5 }
];

// Root route
app.get("/", (req, res) => {
  res.send("Welcome to the Products API!");
});

// Get all products
app.get("/products", (req, res) => {
  res.json(products);
});

// Add product to cart
app.post("/cart", (req, res) => {
  const { productId, quantity } = req.body;

  const product = products.find(p => p.id === productId);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const totalPrice = product.price * quantity;
  res.json({ productId, quantity, totalPrice });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
