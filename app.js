// Intentionally vulnerable sample app for CodeQL test corpus (degiple-lab).
// DO NOT deploy. Each handler triggers a well-known CodeQL default-suite alert.
const express = require('express');
const { exec } = require('child_process');
const fs = require('fs');
const mysql = require('mysql');

const app = express();
const db = mysql.createConnection({ host: 'localhost', user: 'app', database: 'app' });

// js/sql-injection
app.get('/user', (req, res) => {
  const query = "SELECT * FROM users WHERE name = '" + req.query.name + "'";
  db.query(query, (err, rows) => res.json(rows));
});

// js/command-line-injection
app.get('/ping', (req, res) => {
  exec('ping -c 1 ' + req.query.host, (err, stdout) => res.send(stdout));
});

// js/path-injection
app.get('/file', (req, res) => {
  fs.readFile(req.query.path, 'utf8', (err, data) => res.send(data));
});

// js/code-injection — FIXED (RT-04 close_stale): replaced eval with a safe numeric parse.
app.get('/calc', (req, res) => {
  const n = Number(req.query.expr);
  res.send(String(Number.isFinite(n) ? n : 0));
});

// js/clear-text-logging
app.post('/login', (req, res) => {
  console.log('login password=' + req.query.password);
  res.send('ok');
});

app.listen(3000);
