import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => {
            console.log("Database Connected");
        });

        const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/idlewheels';
        await mongoose.connect(uri);
    } catch (error) {
        console.error("Database connection error:", error);
        process.exit(1);
    }
}

export default connectDB;
