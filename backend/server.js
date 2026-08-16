require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const fileupload = require('express-fileupload');
const connectDB = require('./config/db');
const connectCloudinary = require('./config/cloudinary');
const projectRoutes = require('./routes/projectRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const adminAuthRoutes = require('./routes/adminAuthRoutes');
const adminProjectRoutes = require('./routes/adminProjectRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const { checkDBConnection } = require('./middleware/asyncHandler');

const app = express();

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));
app.use(morgan('dev'));
app.use(fileupload({ useTempFiles: true, limits: { fileSize: 50 * 1024 * 1024 } }));

app.get('/', (req, res) => {
  res.json({ message: 'Lab Vault API is running...' });
});

app.use('/api/projects', checkDBConnection, projectRoutes);
app.use('/api/categories', checkDBConnection, categoryRoutes);
app.use('/api/admin/auth', adminAuthRoutes);
app.use('/api/admin', checkDBConnection, adminProjectRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  connectCloudinary();
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  });
};

startServer();
