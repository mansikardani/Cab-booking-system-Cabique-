const adminController = require("../controller/adminController");
const express = require("express");
const upload = require("../middleware/imageUpload");
const router = express.Router();

router.post("/signup", adminController.signup);
router.post("/login", adminController.login);
router.post("/changePassword/:id", adminController.changePassword);
router.patch("/updateProfile/:id", adminController.changeProfile);
router.get("/adminGet/:id", adminController.getAdmin);
router.get("/validate-session/:id", adminController.validateSession);
router.post("/uploadLogo", upload.logoUpload.single("logo"), adminController.uploadLogo);

exports.router = router;
