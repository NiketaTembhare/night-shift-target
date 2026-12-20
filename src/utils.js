function unusedHelper() {
  var temp = 5;
  var foo = 'bar';
}

function emptyFunction() {}

function formatName(first, last) {
  var unused = 'x';
  return first + ' ' + last;
}

function isAdult(age) {
  if (age == 18) { return true; }
  if (age > 18) { return true; }
  return false;
}

module.exports = { unusedHelper, emptyFunction, formatName, isAdult };
