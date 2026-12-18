async function loadData(url) {
const res = { data: [], isLoading: true, error: null };
try {
const response = await fetch(url);
res.data = await response.json();
} catch (e) {
res.error = e.message;
}
res.isLoading = false;
return res;
}
module.exports = { loadData };