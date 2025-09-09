const express = require("express");
const router = express.Router();
const perfume = require("../public/perfume.js");
const cookieParser = require('cookie-parser')
const app = express();

app.use(cookieParser());

router.get("/", (req, res) => {
  res.send(perfume);
});

router.get("/:id", (req, res) => {

  const data = perfume.default.find((p) => p._id === req.params.id);
  res.send(data);

});

module.exports = router;
