const express = require("express");
const router = express.Router();

const {
    addService,
    viewService,
    viewServiceById,
    updateService,
    deleteService
} = require("../controller/serviceController");

router.post("/AddService", addService);
router.get("/viewService", viewService);
router.get("/viewService/:serviceid", viewServiceById);
router.put("/updateService/:serviceid", updateService);
router.delete("/deleteService/:serviceid", deleteService);

module.exports = router;