// Placeholder utilities; intentionally naive for refactoring in labs
function delay(ms) {
  return new Promise(res => setTimeout(res, ms));
}
module.exports = { delay };