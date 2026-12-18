const bcrypt = require('bcrypt');
const ROUNDS = 10;
async function main() {
let total = 0;
for (let i = 1; i <= 13; i++) {
const password = 'password' + i;
const start = Date.now();
const hash = await bcrypt.hash(password, ROUNDS);
const time = Date.now() - start;
total += time;
const ok = await bcrypt.compare(password, hash);
console.log('Пароль ' + i + ': ' + password + ' -> ' + hash + ' (' + time + ' мс, проверка: ' + ok + ')');
}
console.log('Среднее время хеширования: ' + (total / 13).toFixed(1) + ' мс');
const start16 = Date.now();
await bcrypt.hash('password1', 16);
console.log('Для сравнения, 16 раундов: ' + (Date.now() - start16) + ' мс');
console.log('Вывод: с каждым раундом время хеширования увеличивается примерно в 2 раза,');
console.log('поэтому bcrypt намеренно медленный и защищает пароли от перебора.');
}
main().catch(function (err) {
console.error(err);
process.exit(1);
});