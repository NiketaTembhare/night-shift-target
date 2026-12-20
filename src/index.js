const { formatName, isAdult } = require('./utils');
const { discount, label } = require('./orders');
const fs = require('fs');

function run() {
  console.log(formatName('Ada', 'Lovelace'));
  console.log(isAdult(20));
  console.log(label(7));
}

run();
