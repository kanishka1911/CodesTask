const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "root",
  database: "testdb",
});
const db = connection.promise();

db.connect((err) => {
  if (err) {
    console.log("Got an error");
  } else {
    console.log("connection established");
  }
});

module.exports = db;
