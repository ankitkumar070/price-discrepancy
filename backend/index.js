// backend/server.js
import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// Sample mock data (you can later connect this to your scraper or Excel)
const products = [
  {
    id: "P001",
    name: "Halfords Car Battery",
    wasPrice: 100,
    nowPrice: 90,
    livePrice: 95,
    status: "Discrepancy Found",
  },
  {
    id: "P002",
    name: "Halfords Bike Helmet",
    wasPrice: 60,
    nowPrice: 45,
    livePrice: 45,
    status: "No Discrepancy",
  },
  {
    id: "P003",
    name: "Halfords Car Shampoo",
    wasPrice: 10,
    nowPrice: 8,
    livePrice: 10,
    status: "Discrepancy Found",
  },
];

// Endpoint to fetch products
app.get("/api/report", (req, res) => {
  res.json(products);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
