const express = require("express");
const router = express.Router();
const {
  createService,
  getServices,
  updateService,
  deleteService,
  getServiceById,
} = require("../controllers/serviceController");

router.post("/", createService);
router.get("/", getServices);
router.get("/:id",getServiceById)
router.put("/:id", updateService);
router.delete("/:id", deleteService);

module.exports = router;