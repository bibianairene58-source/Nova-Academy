const mysql = require("mysql2");

const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "student_portal",
});

console.log("----------------------------");
console.log("MySQL Database Connected!");
console.log("----------------------------");

module.exports = db;
