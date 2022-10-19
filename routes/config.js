var express = require("express");
var router = express.Router();
const util = require("../utils/index");

/* GET config listing. */
router.get("/", function (req, res, next) {
  res.send(util.config);
});

module.exports = router;
