
const Service = require("../model/serviceModel");

// ADD SERVICE
exports.addService = async (req, res) => {
    try {
        const { title, description, imageurl } = req.body;

        if (!title || !description || !imageurl) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const newService = new Service({
            title,
            description,
            imageurl
        });

        await newService.save();

        res.status(201).json({
            message: "Service Added Successfully!",
            service: newService
        });

    } catch (error) {
        res.status(500).json({
            message: "Error adding service",
            error: error.message
        });
    }
};


// VIEW ALL SERVICES
exports.viewService = async (req, res) => {
    try {
        const services = await Service.find();

        res.status(200).json(services);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching services",
            error: error.message
        });
    }
};


// VIEW SERVICE BY ID
exports.viewServiceById = async (req, res) => {
    try {
        const service = await Service.findById(req.params.serviceid);

        if (!service) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.status(200).json(service);

    } catch (error) {
        res.status(500).json({
            message: "Error fetching service",
            error: error.message
        });
    }
};


// UPDATE SERVICE
exports.updateService = async (req, res) => {
    try {
        const updatedService = await Service.findByIdAndUpdate(
            req.params.serviceid,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedService) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.status(200).json({
            message: "Service Updated Successfully!",
            service: updatedService
        });

    } catch (error) {
        res.status(500).json({
            message: "Error updating service",
            error: error.message
        });
    }
};


// DELETE SERVICE
exports.deleteService = async (req, res) => {
    try {
        const deletedService = await Service.findByIdAndDelete(
            req.params.serviceid
        );

        if (!deletedService) {
            return res.status(404).json({
                message: "Service not found"
            });
        }

        res.status(200).json({
            message: "Service Deleted Successfully!"
        });

    } catch (error) {
        res.status(500).json({
            message: "Error deleting service",
            error: error.message
        });
    }
};
