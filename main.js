const express =require('express')
const mysql = require('mysql2');
const path = require('path');
const port=3000
const app=express()
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // your MySQL username
  password: '',      // your MySQL password
  database: 'event_booking'   // your database name
});
db.connect((err) => {
  if (err) {
    console.error('❌ Database connection failed: ' + err.stack);
    return;
  }
  console.log('✅ Connected to MySQL as ID ' + db.threadId);
});

app.get("/",(req,res)=>{
    res.send("hello done")
})

//booking routes:
app.get("/bookings", (req, res) => {
  const sql = "SELECT * FROM booking";
  db.query(sql, (err, results) => {
    if (err) {
      console.error(err);
      res.status(500).send("Database error");
      return;
    }
    res.render("bookings", { bookings: results });
  });
});
app.get("/events", (req, res) => {
  const sql = "SELECT id, title, description, city_id, address, event_date, total_seats, available_seats, price, category, status, created_at FROM events";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send("Database error");
    res.render("events", { events: results });
  });
});
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) return res.status(500).send("Database error");
    res.render("users", { users: results });
  });
});
app.get("/add-event", (req, res) => {
  res.render("add-event");
});


app.listen(port)