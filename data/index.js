// const bodyParser = require('body-parser')
const fs = require('fs');
const app = require('express')();

// app.use(bodyParser.json())
app.all('/*', (req, res) => {
  //   res.json({ path : req.path })
  const rawdata = fs.readFileSync(`./data${req.path}.json`);
  res.json(JSON.parse(rawdata));
});

module.exports = app;
