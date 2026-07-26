const express=require("express");
const cors=require("cors");
const dotenv=require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app=express();
app.use(cors());
app.use(express.json());

console.log("Auth Routes Loaded");
const authRoutes = require("./routes/authoRoutes");
app.use("/api/auth", authRoutes);

const PORT=process.env.PORT || 5000;


const productRoutes = require("./routes/productRoutes");
const supplierRoutes = require("./routes/supplierRoutes");
const purchaseRoutes = require("./routes/purchaseRoutes");
const salesRoutes = require("./routes/salesRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const staffDashboardRoutes = require("./routes/staffDashboardRoutes");

app.use("/api/product", productRoutes);
app.use("/api/supplier", supplierRoutes);
app.use("/api/purchase", purchaseRoutes);
app.use("/api/sale", salesRoutes);

app.use("/api/dashboard", dashboardRoutes);    
app.use("/api/staff/dashboard", staffDashboardRoutes);
app.get("/",(req,res)=>{
    res.send("Welcome to InVentra Backend ");
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on port ${PORT}`);
});