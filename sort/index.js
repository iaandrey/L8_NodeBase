function sortStrings(arr) {
return arr.slice().sort(function (a, b) {
const x = a.replace(/ /g, '').toLowerCase();
const y = b.replace(/ /g, '').toLowerCase();
if (x < y) return -1;
if (x > y) return 1;
return 0;
});
}
module.exports = { sortStrings };