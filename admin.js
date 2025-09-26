const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { authenticate, requireAdmin } = require('../middleware/auth');

router.post('/election', authenticate, requireAdmin, (req, res) => {
  const { title, description, start_date, end_date } = req.body;
  db.run(`INSERT INTO elections (title,description,start_date,end_date) VALUES (?,?,?,?)`,
    [title,description,start_date,end_date], function(err){
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, title, description, start_date, end_date });
    });
});

router.post('/election/:id/candidate', authenticate, requireAdmin, (req, res) => {
  const election_id = req.params.id;
  const { name, party, details } = req.body;
  db.run(`INSERT INTO candidates (election_id,name,party,details) VALUES (?,?,?,?)`,
    [election_id,name,party,details], function(err){
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, election_id, name, party, details });
    });
});

router.get('/election/:id/results', authenticate, requireAdmin, (req, res) => {
  const id = req.params.id;
  db.all(`SELECT c.id, c.name, c.party, COUNT(v.id) as votes
          FROM candidates c
          LEFT JOIN votes v ON v.candidate_id = c.id
          WHERE c.election_id = ?
          GROUP BY c.id`, [id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ results: rows });
  });
});

module.exports = router;
