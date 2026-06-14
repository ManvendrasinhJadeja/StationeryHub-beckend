// require("dotenv").config();
// const express = require("express");
// const taskRouter = require("./routes/taskRoute");
// const connectDb = require("./config/db");

// const app = express();
// const port = 3000;
// connectDb();

// app.use(express.json());

// app.get("/", (req, res) => res.json({ data: "Hello World!" }));

// app.use("/api/v1/tasks", taskRouter);

// app.listen(port, () => console.log(`Example app, listening on port ${port}!`));
require("dotenv").config();
const express = require("express");
const cors = require("cors"); // Integrated to unlock cross-origin client data streaming
const productRouter = require("./routes/productRoute");
const connectDb = require("./config/db");

const app = express();
// Using environment variable injection with a fallback to avoid port clashes with Vite
const port = process.env.PORT || 3000; 

// Initialize your MongoDB connection engine
connectDb();

// --- GLOBAL MIDDLEWARE ---
app.use(cors()); // Enables your frontend React app to run fetch/axios requests safely
app.use(express.json()); // Parses incoming json request bodies



// --- SYSTEM ENTRY POINT ---
app.get("/", (req, res) => {
  res.status(200).json({ 
    status: "success",
    message: "Om Stationery API Core Engine Online" 
  });
});

// --- API ROUTE MOUNTING ---
// Changed path mount point from tasks to products to match your architecture context
app.use("/api/v1/products", productRouter);
// --- API ROUTE MOUNTING ---
// 1. Double check that this path exactly matches what your frontend is calling!
app.use("/api/v1/products", productRouter);

// 2. Add a fallback diagnostic route right below it to help you debug live in the browser
app.use("/api/v1/product", productRouter); // Temporary fallback wrapper for singular calls

// 3. Catch-all route to tell you exactly what path the server received if it still fails
app.use((req, reqRes) => {
  reqRes.status(404).json({
    status: "failed",
    message: `The endpoint ${req.originalUrl} does not exist on this server instance.`
  });
});
// Start the server instance listener
app.listen(port, () => {
  console.log(`Om Stationery Backend API running smoothly on port ${port}!`);
});