const Product = require("../models/product");
const Sale = require("../models/sale");

const getStaffDashboard = async (req, res) => {
  try {

    // Total Products
    const totalProducts = await Product.countDocuments();

    // Products with quantity less than 10
    const lowStockCount = await Product.countDocuments({
      quantity: { $lt: 10 }
    });

    // Today's sales
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const todaySalesData = await Sale.find({
      saleDate: { $gte: today }
    });

    const todaySales = todaySalesData.reduce(
      (sum, sale) => sum + sale.totalAmount,
      0
    );

    // Recent Transactions
    const recentSales = await Sale.find()
      .sort({ saleDate: -1 })
      .limit(5);

    const recentTransactions = recentSales.map((sale) => ({
      billNo: sale._id.toString().slice(-6),
      customer: "Walk-in Customer",
      amount: sale.totalAmount,
      date: new Date(sale.saleDate).toLocaleDateString("en-IN")
    }));

    res.status(200).json({
      success: true,
      data: {
        totalProducts,
        lowStockCount,
        todaySales,
        recentTransactions
      }
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

module.exports = {
  getStaffDashboard
};