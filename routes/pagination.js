var express = require("express");
var router = express.Router();
const util = require("../utils/index");
const faker = require("faker");
faker.setLocale("zh_CN");
var createError = require("http-errors");

/* GET config listing. */
router.post("/", function (req, res, next) {
  const { columnIDs, first } = req.body;

  if (!columnIDs || !first) {
    next(createError(404));
  }

  res.send(
    faker.datatype.array(first).map((_, i) => {
      var res = {
        id: faker.datatype.uuid(),
      };
      const n = 12;
      let numColumnID = "";
      const d = Date.now();

      columnIDs.forEach((columnID, j) => {
        const v = util.config.find((a) => a.id == columnID);
        if (!v) {
          return;
        }
        if (j === 0) {
          res[v.id] = faker.company.companyName();
          return;
        }
        if (v.type === "number") {
          if (!numColumnID && numColumnID != v.id) {
            numColumnID = v.id;
          }
          if (numColumnID === v.id && i < 6) {
            res[v.id] = n;
            return;
          }
          if (numColumnID === v.id && i < 9) {
            res[v.id] = n + 1;
            return;
          }
          res[v.id] = util.fakerData(v.type);
          return;
        }
        if (v.type === "date") {
          if (!columnID && columnID != v.id) {
            columnID = v.id;
          }
          if (columnID === v.id && i < 8) {
            res[v.id] = d;
            return;
          }
          res[v.id] = util.fakerData(v.type);
          return;
        }
        res[v.id] = util.fakerData(v.type);
      });
      return res;
    })
  );
});

module.exports = router;
