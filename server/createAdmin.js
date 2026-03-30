require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB...');

        const adminExists = await User.findOne({ email: 'admin@travel.com' });
        if (adminExists) {
            console.log('Admin user already exists!');
            process.exit();
        }

        const admin = new User({
            name: 'Admin',
            email: 'admin@travel.com',
            password: 'admin123',
            role: 'Admin'
        });

        await admin.save();
        console.log('Admin user created successfully!');
        console.log('Email: admin@travel.com');
        console.log('Password: admin123');
        process.exit();
    } catch (error) {
        console.error('Error creating admin:', error.message);
        process.exit(1);
    }
};

createAdmin();
