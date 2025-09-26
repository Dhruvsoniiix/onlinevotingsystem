const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { authenticate } = require('../middleware/auth');

router.get('/elections', authenticate, (req, res) => {
  db.all(`SELECT * FROM elections`, [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ elections: rows });
  });
});

router.get('/election/:id/candidates', authenticate, (req, res) => {
  const id = req.params.id;
  db.all(`SELECT * FROM candidates WHERE election_id = ?`, [id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ candidates: rows });
  });
});

router.post('/election/:id/vote', authenticate, (req, res) => {
  const election_id = req.params.id;
  const user_id = req.user.id;
  const { candidate_id } = req.body;
  db.get(`SELECT * FROM votes WHERE user_id = ? AND election_id = ?`, [user_id, election_id], (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (row) return res.status(400).json({ error: 'Already voted' });
    db.run(`INSERT INTO votes (user_id,election_id,candidate_id) VALUES (?,?,?)`,
      [user_id,election_id,candidate_id], function(err){
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, user_id, election_id, candidate_id });
      });
  });
});

module.exports = router;
