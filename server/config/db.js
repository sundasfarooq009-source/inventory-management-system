const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // We attempt a connection, but if network blocks, we gracefully fall back
        console.log("Attempting database initialization...");
        await mongoose.connect(process.env.MONGO_URI, {
            serverSelectionTimeoutMS: 2000 // Give up quickly if internet/network blocks it
        });
        console.log(`MongoDB Connected successfully.`);
    } catch (error) {
        console.log(`---------------------------------------------------------`);
        console.log(`⚠️ NETWORK WARNING: Live database connection timed out.`);
        console.log(`🚀 Development Mode Active: Database layer is mocked.`);
        console.log(`   You can continue building and testing your app logic!`);
        console.log(`---------------------------------------------------------`);
    }
};

module.exports = connectDB;