import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL, {
            dbName: process.env.DB_NAME || 'authenticationproject'
        });
        console.log(`✅ MongoDB connected to database: ${process.env.DB_NAME}`);
    } catch (err) {
        console.error('MongoDB error:', err.message);
        process.exit(1);
    }
};

export { connectDB };