const path = require('path');
const fm = require('./index');
const projectDir = path.join(__dirname, '..');
const demoDir = path.join(projectDir, 'demo-tmp');
const demoFile = path.join(demoDir, 'sample.txt');
const copy = path.join(demoDir, 'sample-copy.txt');
async function main() {
fm.createDirSync(demoDir);
fm.writeFileSync(demoFile, 'Привет, мир!\n\n Это тест файла \n');
console.log('sync read:', JSON.stringify(fm.readFileSync(demoFile)));
fm.removeNoiseSync(demoFile);
console.log('после удаления шума:', JSON.stringify(fm.readFileSync(demoFile)));
fm.editFileSync(demoFile, 'мир', 'Node.js');
fm.deleteTextSync(demoFile, 'тест');
console.log('после изменения и удаления:', JSON.stringify(fm.readFileSync(demoFile)));
fm.copyFileSync(demoFile, copy);
console.log('список файлов проекта:', fm.listProjectFilesSync(projectDir));
fm.deleteDirSync(demoDir);
await fm.createDir(demoDir);
await fm.writeFile(demoFile, 'Асинхронно:\n\n строка с шумом\n');
console.log('async read:', JSON.stringify(await fm.readFile(demoFile)));
await fm.removeNoise(demoFile);
await fm.editFile(demoFile, 'Асинхронно', 'Async');
await fm.deleteText(demoFile, 'шумом');
console.log('async после обработки:', JSON.stringify(await fm.readFile(demoFile)));
await fm.copyFile(demoFile, copy);
console.log('async список файлов проекта:', await fm.listProjectFiles(projectDir));
await fm.deleteDir(demoDir);
console.log('Удаление шума по проекту:', fm.removeNoiseInProjectSync(projectDir));
}
main().catch(function (err) {
console.error(err);
process.exit(1);
});