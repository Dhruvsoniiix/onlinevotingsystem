const db = require('../config/db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'replace_with_secure_secret';
const signup = async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!email || !password) return res.status(400).json({error:'Missing fields'});
  const hashed = await bcrypt.hash(password, 10);
  db.run(
    `INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)`,
    [name || '', email, hashed, role || 'user'],
    function(err) {
      if (err) return res.status(400).json({ error: err.message });
      const user = { id: this.lastID, email, name, role: role || 'user' };
      const token = jwt.sign(user, JWT_SECRET);
      res.json({ user, token });
    }
  );
};
const login = (req, res) => {
  const { email, password } = req.body;
  db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, row) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!row) return res.status(400).json({ error: 'Invalid credentials' });
    const ok = await bcrypt.compare(password, row.password);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
    const user = { id: row.id, email: row.email, name: row.name, role: row.role };
    const token = jwt.sign(user, JWT_SECRET);
    res.json({ user, token });
  });
};
module.exports = { signup, login };
