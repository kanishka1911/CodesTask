const { error } = require("console");
const pool = require("../db/db");
const billing = require("../service/billing.service");
//Post   /usage
exports.recordUsage = (req, res) => {
  try {
    console.log("I went here", req.body);
    const { userId, action, usedUnits } = req.body;

    pool.query(
      `INSERT INTO UsageRecords (userId,  action, usedUnits) VALUES (?, ? ,?) `,
      [userId, action, usedUnits]
    );

    return res.json({ message: "Usage recorded successfully" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

//GET /users/:id/current-usage

exports.currentUsage = async (req, res) => {
  try {
    const userId = req.params.id;
    const plan = await billing.getactivePlan(userId);

    if (!plan) {
      return res.status(404).json({ error: "No Active plan found" });
    }

    const usage = await billing.getMonthlyUsage(userId);
    const remaining = plan.monthlyQuota - usage.totalUsed;

    return res.json({
      totalUsed: usage.totalUsed,
      remainingUnits: remaining < 0 ? 0 : remaining,
      planInfo: {
        planId: plan.id,
        name: plan.planName,
        monthlyQuota: plan.monthlyQuota,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

//GET /users/:id/billing-summary

exports.billingSummary = async (req, res) => {
  try {
    const userId = req.params.id;
    const plan = await billing.getactivePlan(userId);
    
    if (!plan) {
      return res.status(404).json({ error: "No active plan found" });
    }
    
    const usage = await billing.getMonthlyUsage(userId);

    const totalUsage = usage.totalUsed;
    const quota = plan.monthlyQuota;

    let extraUnits = 0;
    let extraCharges = 0;

    if (totalUsage > quota) {
      extraUnits = totalUsage - quota;
      extraCharges = extraUnits * plan.extraChargePerUnit;
    }

    return res.json({
      totalUsage,
      planQuota: quota,
      extraUnits,
      extraCharges: Number(extraCharges.toFixed(2)),
      planInfo: {
        planId: plan.id,
        name: plan.planName,
        monthlyQuota: plan.monthlyQuota,
        extraChargesPerUnit: plan.extraChargePerUnit,
      },
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
