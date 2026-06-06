const mongoose = require("mongoose");

const dbURI = "mongodb://localhost:27017"; // URI from your connect.js

const cleanDatabase = async () => {
  try {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(dbURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("Connected! Fetching databases...");
    
    // In Mongoose, if no DB name is in URI, it defaults to 'test'
    // Let's drop the 'test' database to be sure.
    const connection = mongoose.connection;
    const dbName = connection.db.databaseName;
    
    console.log(`Cleaning database: ${dbName}...`);
    
    await connection.db.dropDatabase();
    
    console.log("✅ Database cleaned successfully!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error cleaning database:", error);
    process.exit(1);
  }
};

cleanDatabase();

