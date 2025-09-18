const express =require('express')
const mysql = require('mysql2');
const path = require('path');
// const bodyParser = require('body-parser');
const port=3000
const app=express()
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true })); // parse form data
app.use(express.json()); // parse JSON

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
  const sql = "SELECT e.id, e.title, c.city_name, e.event_date, e.total_seats,e.price, e.status FROM events e, city c where e.city_id=c.id";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send("Database error");
    res.render("events", { events: results });
  });
});
app.get("/users", (req, res) => {
  const sql = "SELECT u.id, u.name, u.email, u.number, c.city_name FROM user_data u,city c where u.city_id=c.id";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).send("Database error");
    res.render("users", { users: results });
  });
});
app.get("/add-event", (req, res) => {
  res.render("add-event");
});

app.post('/add-event', (req, res) => {
  const { title, description, city_id, address, event_date, total_seats, available_seats, price, category, status } = req.body;

  const sql = `INSERT INTO events 
    (title, description, city_id, address, event_date, total_seats, available_seats, price, category, status, image, created_at) 
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, NOW())`;

  db.query(sql, [title, description, city_id, address, event_date, total_seats, available_seats, price, category, status], (err, result) => {
    if (err) {
      console.error('❌ Error inserting event:', err);
      res.send('Failed to add event');
    } else {
      console.log('✅ Event added:', result.insertId);
      res.redirect('/events'); // redirect to events list
    }
  });
});


app.listen(port)