const Service = require("../models/Service");

// Create Service
const createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json({
      success:true,
      message:"Service successfully created"
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// Get All Services
const getServices = async (req, res) => {
  try {
    const services = await Service.find();
    res.json({
      success:true,
      data:services
    });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Service
const updateService = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedService = await Service.findByIdAndUpdate(id, req.body, {
      returnDocument:"after",  // returns the newly modified document instead of original
      runValidators: true,
    });

    if (!updatedService) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json(updatedService);
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

// Delete Service
const deleteService = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedService = await Service.findByIdAndDelete(id);

    if (!deletedService) {
      return res.status(404).json({ message: "Service not found" });
    }

    res.json({ message: "Service deleted successfully", id });
  } catch (error) {
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = {
  createService,
  getServices,
  getServiceById ,
  updateService,
  deleteService,
};