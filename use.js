const fs = require('fs');
const path = require('path');
const { sortStrings } = require('./sort');
const { loadData } = require('./loader');
async function main() {
const res = await loadData('https://jsonplaceholder.typicode.com/users');
if (res.isLoading) {
console.log('Загрузка...');
return;
}
if (res.error) {
console.log('Ошибка:', res.error);
return;
}
const names = sortStrings(res.data.map(function (user) {
return user.name;
}));
const emails = res.data.map(function (user) {
return user.email;
});
const dir = path.join(__dirname, 'users');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'names.txt'), names.join('\n'), 'utf8');
fs.writeFileSync(path.join(dir, 'emails.txt'), emails.join('\n'), 'utf8');
console.log('Имена по алфавиту:');
console.log(names.join('\n'));
console.log('Созданы файлы users/names.txt и users/emails.txt');
}
main().catch(function (err) {
console.error(err);
process.exit(1);
});