const express = require("express");
const router = express.Router();
const controller = require("../controller/user.controller");

router.post("/usage", controller.recordUsage);
router.get("/users/:id/current-usage", controller.currentUsage);
router.get("/users/:id/billing-summary", controller.billingSummary);

module.exports = router;
