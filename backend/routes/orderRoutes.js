const express = require("express");

const router = express.Router();

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  updateOrderStatus,
  getDashboardStats,
} = require("../controllers/orderController");

router.post("/", createOrder);

router.get("/", getOrders);

router.get("/stats",getDashboardStats)

router.get("/:id", getOrderById);

router.put("/:id/status", updateOrderStatus);

router.delete("/:id", deleteOrder);

module.exports = router;