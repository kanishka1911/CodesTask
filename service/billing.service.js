const db = require("../db/db");
async function getactivePlan(userId) {
  console.log(userId, "provided id");
  const [rows] = await db.query(
    `SELECT p.id, p.name as planName, 
    p.monthlyQuota, p.extraChargePerUnit 
    FROM subscriptions s JOIN plans p 
    ON s.planId = p.id WHERE s.userId = ? AND s.isActive = 1 LIMIT 1`,
    [userId]
  );
  console.log("data of paln", rows);
  return rows[0];
}

async function getMonthlyUsage(userId) {
  const [rows] = await db.query(
    `SELECT COALESCE(SUM(usedUnits),0) AS totalUsed FROM UsageRecords WHERE userId =? AND MONTH(createdAt) = MONTH(CURDATE()) AND YEAR(createdAt) = YEAR(CURDATE())`,
    [userId]
  );
  return rows[0];
}

module.exports = {
  getactivePlan,
  getMonthlyUsage,
};
