const Service = require("../model/serviceModel");
const Contact = require("../model/contactModel");

exports.getDashboardStats = async (req, res) => {
    try {
        console.log("Dashboard Controller Running");

        const services = await Service.find();
        console.log("Services found:", services.length);

        const messages = await Contact.find();
        console.log("Messages found:", messages.length);

        res.status(200).json({
            totalProjects: 0,
            activeServices: services.length,
            newMessages: messages.length,
            portfolioItems: 0
        });

    } catch (error) {
        console.log("ERROR:", error);

        res.status(500).json({
            message: error.message
        });
    }
};