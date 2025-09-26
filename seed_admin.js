const bcrypt = require('bcrypt');
const db = require('../config/db');
const seedAdmin = async ()=>{
  const hashed = await bcrypt.hash('admin123', 10);
  db.run(`INSERT OR IGNORE INTO users (id,name,email,password,role) VALUES (1,'Admin','admin@example.com',?, 'admin')`, [hashed], function(err){
    if (err) console.error(err);
    else console.log('Admin seeded (if not existed).');
    process.exit(0);
  });
};
seedAdmin();
