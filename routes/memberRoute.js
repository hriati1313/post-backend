const express = require("express");

const memberController = require("../controllers/memberController");

const router = express.Router();

router.post("/post", memberController.createMember);

router.get("/get", memberController.getMember);

module.exports = router;
