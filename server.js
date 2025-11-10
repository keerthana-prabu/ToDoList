const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const mysql = require("mysql2");

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(bodyParser.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Keer@12SQL",
  database: "todo"
});

db.connect((err) => {
  if (err) {
    console.log("Error connecting to MySQL:", err);
  } else {
    console.log("Connected to MySQL database");
  }
});


app.get("/tasks", (req, res) => {
  const sql = "SELECT * FROM tasks"
  db.query(sql, (err, results) => {
    if (err){
      return res.status(500).json({error : "Database error"});

    } else{
  res.status(200).json(results);
    }
  });
});

app.post("/tasks", (req, res) => {
  const { title } = req.body;
const sql = "INSERT INTO tasks (title) VALUES (?)";

db.query(sql, [title], (err, result) => {
  if (err) {
    console.error("Error inserting task :", err);
    return res.status(500).json({error : "Database insert eror"});
  } else {
    res.status(201).json({message : "Task inserted successfully", id: result.insertId});
  }});
});

app.put("/tasks/:id", (req, res) => {
  const { id } = req.params;
  const { completed } = req.body;

  const sql = "UPDATE tasks SET completed = 1 WHERE id = ?";
db.query(sql, [completed, id], (err, result) => {
  if(err) {
    console.error("Database update error");
    return res.status(500).json({error : "Database update error"});
  } else {
    res.status(200).json({message: "Task updated"});
  }
});
}
);


app.delete("/tasks/:id", (req, res) => {
const { id } = req.params;
  const sql = "DELETE FROM tasks completed = ? WHERE id = ?";

  db.query(sql, [id], (err, result) => {
    if(err) {
      console.error("Error deleting task");
      return res.status(500).json({error : "Database delete error"});
    }


    else{
      res.status(200).json({message : 'Task deleted successfully'});
    }
  });
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
})
