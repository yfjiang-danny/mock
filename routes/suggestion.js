var express = require("express");
var router = express.Router();
const faker = require("faker");
faker.setLocale("zh_CN");

/* GET suggestion */
router.get("/", function (req, res, next) {
  res.send(
    faker.datatype.array(20).map((_, i) => {
      var res = {
        id: faker.datatype.uuid(),
        name: faker.company.companyName(),
      };

      return res;
    })
  );
});

module.exports = router;
