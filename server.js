const express = require("express");
const path = require("path");
const db = require("./database");

const app = express();
//(app.use mostly used for html and css files not for ejs files)
app.use(express.static("public"));
app.set("view engine", "ejs");

//(body parser works with form data and json data;
//  when it comes to the server it goes into the
// request object and we can access it using req.body)
app.use(express.urlencoded({ extended: true }));

app.get("/", function (req, res) {
  // res.sendFile(path.join(__dirname, 'public', 'login.html'));
  res.render("register");
});



app.get("/login", function (req, res) {
  res.render("login");
});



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


app.get("/dashboard", function (req, res) {
  res.render("dashboard");
});

//(post is used to send data to the server and get a response back)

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


app.listen(3000, () => {
  console.log("---------------------------------------------");
  console.log("Student Portal Started on Port 3000");
  console.log("http://localhost:3000");
  console.log("---------------------------------------------");
});
