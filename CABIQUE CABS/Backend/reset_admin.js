const mongoose = require("mongoose");
const adminModel = require("./model/admin");
const bcrypt = require("bcryptjs");

mongoose.connect("mongodb://127.0.0.1:27017/cabique", {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(async () => {
  console.log("DB Connected. Searching for admins...");
  const admins = await adminModel.admin.find({});
  if (admins.length === 0) {
    console.log("No admins found in the database. Creating a new superadmin account...");
    const data = new adminModel.admin({
      firstName: "Super",
      lastName: "Admin",
      email: "admin@Cabique.com",
      password: await bcrypt.hash("admin123", 10),
      lastLoggin: null,
    });
    await data.save();
    console.log("âœ… Created new Admin account: admin@Cabique.com | Password: admin123");
  } else {
    for (let admin of admins) {
      console.log(`Found Admin => Email: ${admin.email}, First Name: ${admin.firstName}`);
      s
      const saltRounds = 10;
      const hashedPassword = await bcrypt.hash("admin123", saltRounds);
      await adminModel.admin.updateOne(
        { _id: admin._id },
        { $set: { password: hashedPassword } }
      );
      console.log(`âœ… Password successfully reset to 'admin123' for ${admin.email}`);
    }
  }
  process.exit(0);
}).catch(err => {
  console.error("DB connection error:", err);
  process.exit(1);
});
