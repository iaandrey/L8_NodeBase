require('dotenv').config();
const os = require('os');
function getOsInfo() {
console.log('Платформа:', os.platform());
console.log('Свободная память:', (os.freemem() / 1024 / 1024 / 1024).toFixed(2), 'GB');
console.log('Домашняя папка:', os.homedir());
console.log('Имя компьютера:', os.hostname());
console.log('Сетевые интерфейсы:', Object.keys(os.networkInterfaces()).join(', '));
}
function isFreeMemoryMoreThan4GB() {
const gb = 4 * 1024 * 1024 * 1024;
if (os.freemem() > gb) {
console.log('Свободной памяти больше 4GB: да');
return true;
}
console.log('Свободной памяти больше 4GB: нет');
return false;
}
function checkMode() {
if (process.env.MODE !== 'user') {
console.log('Доступ запрещён');
return false;
}
return true;
}
if (checkMode()) {
getOsInfo();
isFreeMemoryMoreThan4GB();
}
module.exports = { getOsInfo, isFreeMemoryMoreThan4GB, checkMode };