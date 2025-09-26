const express = require('express');
const cors = require('cors');
const initDb = require('./models/init_db');
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const userRoutes = require('./routes/user');
const reportsRoutes = require('./routes/reports');

const app = express();
app.use(cors());
app.use(express.json());

initDb();

app.use('/auth', authRoutes);
app.use('/admin', adminRoutes);
app.use('/user', userRoutes);
app.use('/reports', reportsRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
