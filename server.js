require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./swagger');
const cors = require('cors');
const path = require('path');
const sequelize = require('./models/index');
const User = require('./models/user');
const Student = require('./models/student');
const Exam = require('./models/exam');
const Grade = require('./models/grade');

const authRoutes = require('./routes/auth');
const studentRoutes = require('./routes/students');
const examRoutes = require('./routes/exams');
const gradeRoutes = require('./routes/grades');

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// serve frontend static
app.use(express.static(path.join(__dirname, 'frontend')));

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/exams', examRoutes);
app.use('/api/grades', gradeRoutes);

// fallback to index.html for single page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend', 'index.html'));
});

const PORT = process.env.PORT || 4000;

async function start(){
  try {
    await sequelize.authenticate();
    // sync all models
    await sequelize.sync({ alter: true });
    console.log('Database & models synced.');
    app.listen(PORT, ()=> console.log(`API + frontend running on http://localhost:${PORT}`));
  } catch (err) {
    console.error('Unable to start server:', err);
    process.exit(1);
  }
}

start();
