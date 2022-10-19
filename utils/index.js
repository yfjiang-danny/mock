const faker = require("faker");

var columnType = [
  "shortText",
  "longText",
  "date",
  "singleSelect",
  "multiSelect",
  //   "richText",
  "number",
];
faker.setLocale("zh_CN");
var pinned = 0;
var columnConfigs = faker.datatype.array(10).map((_, i) => {
  if (i === 0) {
    return {
      id: "primaryColumn",
      title: "企业简称",
      type: "shortText",
      pinned: true,
      lockPinned: true,
      minWidth: 100,
      maxWidth: 300,
      resizable: true,
    };
  }
  const type = faker.helpers.randomize(columnType);
  const minWidth = faker.datatype.number({ min: 100, max: 300 });
  var p = false;
  if (pinned < 5) {
    p = faker.datatype.boolean();
    pinned++;
  }
  return {
    id: faker.datatype.uuid(),
    title: faker.name.firstName() + `（${type}）`,
    resizable: type == "multiSelect" || faker.datatype.boolean(),
    sortable: type == "number" || type == "date" ? true : false,
    editable: faker.datatype.boolean(),
    pinned: p,
    type: type,
    minWidth: minWidth,
    maxWidth: minWidth * 2,
    // width: minWidth,
    lockPinned: faker.datatype.boolean(),
    filter: faker.datatype.boolean(),
    // flex: faker.datatype.number({ min: 1, max: 10 }),
  };
});

function fakerData(type) {
  switch (type) {
    case "number":
      return faker.datatype.number(100000000);
    case "shortText":
      return faker.random.words(10);

    case "longText":
      return faker.random.words(100);

    case "date":
      return faker.datatype.datetime(Date.now()).getTime();

    case "singleSelect":
      return faker.random.words(5);

    case "multiSelect":
      return faker.datatype
        .array(faker.datatype.number(10))
        .map(() => faker.random.word("string"));

    case "richText":
      return faker.datatype.array(faker.datatype.number(5)).map((_, i) => {
        return {
          pattern: "plain",
          value: faker.random.word("string"),
        };
      });

    default:
      return "";
  }
}

module.exports = {
  config: columnConfigs,
  type: columnType,
  fakerData: fakerData,
};
