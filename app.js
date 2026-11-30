const express = require("express");
const path = require("path");

const db = require("./database");

const app = express();

app.use(express.static("public"));

app.set("view engine", "ejs");

//body persa allow the server to extract the Data from form
//body persa is require whenever there is form
app.use(express.urlencoded({ extended: true }));

app.get("/", function (req, res) {
  //res.sendFile(path.join(__dirname, "public","login.html"));
  res.render("login");
});

app.get("/login", function (req, res) {
  res.render("login");
});

// =======================================================
// FIRST LOGIN - THIS IS THE REAL LOGIN
// WHAT IT DOES:
// 1. Takes email and password from login form
// 2. SELECT - Checks if that email and password exist in students table
// 3. If not found - Shows "Invalid email or password" on login page
// 4. If found - Takes that student and shows dashboard page
// THIS ONE IS WORKING. THIS ONE RUNS.
// =======================================================
app.post("/login", function (req, res) {
  var email = req.body.email;
  var password = req.body.password;

  const sql = `
        SELECT * FROM students
        WHERE email = ? AND password = ?
    `;

  db.execute(sql, [email, password], function (error, students) {
    if (error) {
      console.log(error);

      return res.send("Login failed");
    }

    // CHECK LOGIN DETAILS

    if (students.length === 0) {
      return res.render("login", {
        message: "Invalid email or password",
      });
    }

    // GET STUDENT DETAILS

    var student = students[0];

    // DISPLAY DASHBOARD DIRECTLY

    res.render("dashboard", {
      student: student,
    });
  });
});

app.get("/register", function (req, res) {
  res.render("register");
});

// =======================================================
// REGISTER - FOR NEW STUDENTS
// WHAT IT DOES:
// 1. Takes fullname, email, phone, course, password from register form
// 2. INSERT - Saves new student inside students table
// 3. If error - Shows "Registration failed"
// 4. If success - Takes you to /login page
// =======================================================
app.post("/register", function (req, res) {
  var fullname = req.body.fullname;
  var email = req.body.email;
  var phone = req.body.phone;
  var course = req.body.course;
  var password = req.body.password;

  const sql = `
        INSERT INTO students
        (fullname, email, phone, course, password)
        VALUES (?, ?, ?, ?, ?)
    `;

  db.execute(
    sql,
    [fullname, email, phone, course, password],
    function (error, result) {
      if (error) {
        console.log(error);

        return res.send("Registration failed");
      }

      res.redirect("/login");
    },
  );
});

// =======================================================
// SECOND LOGIN - THIS ONE HAS THE SAME NAME "/login"
// WHAT IT DOES:
// 1. Takes email and password from login form again
// 2. INSERT - Tries to save email and password inside students table as a NEW row
// 3. It does NOT check if you already exist. It does NOT show dashboard.
// 4. It does NOT send any reply back to the browser (no res.send / res.render)
// NOTE FOR YOUR ASSIGNMENT:
// This one will NOT run, because the FIRST /login above already ran.
// Express stops at the first /login. It never reaches this second one.
// And because it has no res.send, if it ever ran alone, the page would keep rolling.
// =======================================================
app.post("/login", function (req, res) {
  var email = req.body.email;
  var password = req.body.password;
  const sql = `
            INSERT INTO students
            (email, password)

            VALUES (?, ?)
        `;

  db.execute(sql, [email, password]);
});

app.listen(3000, () => {
  console.log("----------------------------");

  console.log("Nova Academy started");

  console.log(" server is running on http://localhost:3000");
  console.log("----------------------------");
});
