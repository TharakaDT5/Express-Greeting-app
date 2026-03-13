const express = require('express');
const path = require('path');

const app = express();
const port = 3001;

let userName = "";

const name = "Dasun Tharaka";
const userId = "33904";

app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname,)));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/submit', (req, res) => {
  userName = req.body.username;
  res.redirect('/greeting');
});

app.get('/greeting', (req, res) => {
  res.sendFile(path.join(__dirname, 'greeting.html'));
});

app.get('/get-username', (req, res) => {
  res.json({ username: userName });
});

app.listen(port, () => {
  console.log("Server Started Successfully");
  console.log("Name:", name);
  console.log("User ID:", userId);
  console.log(`Server is running at http://localhost:${port}`);
});