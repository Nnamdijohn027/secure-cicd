const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    status: "UP",
    service: "secure-ci-cd-api"
  });
});

module.exports = router;