const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { authenticate, requireAdmin } = require('../middleware/auth');
const createCsvWriter = require('csv-writer').createObjectCsvStringifier;

router.get('/election/:id', authenticate, requireAdmin, (req, res) => {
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

router.get('/election/:id/csv', authenticate, requireAdmin, (req, res) => {
  const id = req.params.id;
  db.all(`SELECT c.name, c.party, COUNT(v.id) as votes
          FROM candidates c
          LEFT JOIN votes v ON v.candidate_id = c.id
          WHERE c.election_id = ?
          GROUP BY c.id`, [id], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    const csvStringifier = createCsvWriter({
      header: [
        {id: 'name', title: 'candidate_name'},
        {id: 'party', title: 'party'},
        {id: 'votes', title: 'votes'}
      ]
    });
    const header = csvStringifier.getHeaderString();
    const records = rows;
    res.setHeader('Content-disposition', 'attachment; filename=election_'+id+'.csv');
    res.set('Content-Type', 'text/csv');
    res.send(header + csvStringifier.stringifyRecords(records));
  });
});

module.exports = router;
