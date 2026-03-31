const mongoose = require('mongoose');
const Admin = require('./models/Admin');
require('dotenv').config();

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/school_management')
.then(async () => {
  console.log('MongoDB Connected for Seeding');
  
  const existingAdmin = await Admin.findOne({ username: 'admin' });
  if (existingAdmin) {
    console.log('Admin already exists. Skipping seed.');
    process.exit(0);
  }

  const newAdmin = new Admin({
    username: 'admin',
    password: 'password123',
    email: 'admin@school.com'
  });

  await newAdmin.save();
  console.log('Admin user seeded! Username: admin, Password: password123');
  process.exit(0);
})
.catch(err => {
  console.error('Error connecting to Database:', err);
  process.exit(1);
});
