const fs = require('fs');
const path = require('path');
function removeNoiseText(text) {
let lines = text.split(/\r?\n/);
let result = [];
for (let i = 0; i < lines.length; i++) {
let line = lines[i].replace(/[ \t]+/g, ' ').trim();
if (line !== '') {
result.push(line);
}
}
return result.join('\n');
}
function getAllFiles(dir, base) {
if (!base) base = dir;
let result = [];
let items = fs.readdirSync(dir, { withFileTypes: true });
for (let i = 0; i < items.length; i++) {
let item = items[i];
if (item.name === 'node_modules' || item.name === '.git') continue;
let full = path.join(dir, item.name);
if (item.isDirectory()) {
result = result.concat(getAllFiles(full, base));
} else {
result.push(path.relative(base, full));
}
}
return result;
}
function writeFileSync(file, text) {
fs.writeFileSync(file, text, 'utf8');
}
function readFileSync(file) {
return fs.readFileSync(file, 'utf8');
}
function editFileSync(file, from, to) {
let text = fs.readFileSync(file, 'utf8');
fs.writeFileSync(file, text.replace(from, to), 'utf8');
}
function deleteTextSync(file, text) {
let lines = fs.readFileSync(file, 'utf8').split(/\r?\n/);
let result = lines.filter(function (line) {
return line.indexOf(text) === -1;
});
fs.writeFileSync(file, result.join('\n'), 'utf8');
}
function removeNoiseSync(file) {
let text = fs.readFileSync(file, 'utf8');
fs.writeFileSync(file, removeNoiseText(text), 'utf8');
}
function copyFileSync(src, dest) {
fs.copyFileSync(src, dest);
}
function createDirSync(dir) {
fs.mkdirSync(dir, { recursive: true });
}
function deleteDirSync(dir) {
fs.rmSync(dir, { recursive: true, force: true });
}
function removeNoiseInProjectSync(dir) {
let files = getAllFiles(dir);
let changed = [];
for (let i = 0; i < files.length; i++) {
if (files[i].indexOf('.env') !== -1 || files[i].indexOf('.gitignore') !== -1) continue;
if (files[i].indexOf('package-lock.json') !== -1) continue;
let full = path.join(dir, files[i]);
let text = fs.readFileSync(full, 'utf8');
let clean = removeNoiseText(text);
if (text !== clean) {
fs.writeFileSync(full, clean, 'utf8');
changed.push(files[i]);
}
}
return changed;
}
function listProjectFilesSync(dir) {
return getAllFiles(dir);
}
function cleanProjectSync(dir) {
let files = getAllFiles(dir);
for (let i = 0; i < files.length; i++) {
let name = path.basename(files[i]);
if (files[i] === 'package.json' || name === '.gitignore') continue;
if (name.indexOf('.env') === 0) continue;
fs.rmSync(path.join(dir, files[i]), { recursive: true, force: true });
}
}
async function writeFile(file, text) {
await fs.promises.writeFile(file, text, 'utf8');
}
async function readFile(file) {
return fs.promises.readFile(file, 'utf8');
}
async function editFile(file, from, to) {
let text = await fs.promises.readFile(file, 'utf8');
await fs.promises.writeFile(file, text.replace(from, to), 'utf8');
}
async function deleteText(file, text) {
let lines = (await fs.promises.readFile(file, 'utf8')).split(/\r?\n/);
let result = lines.filter(function (line) {
return line.indexOf(text) === -1;
});
await fs.promises.writeFile(file, result.join('\n'), 'utf8');
}
async function removeNoise(file) {
let text = await fs.promises.readFile(file, 'utf8');
await fs.promises.writeFile(file, removeNoiseText(text), 'utf8');
}
async function copyFile(src, dest) {
await fs.promises.copyFile(src, dest);
}
async function createDir(dir) {
await fs.promises.mkdir(dir, { recursive: true });
}
async function deleteDir(dir) {
await fs.promises.rm(dir, { recursive: true, force: true });
}
async function listProjectFiles(dir) {
let files = [];
let items = await fs.promises.readdir(dir, { withFileTypes: true });
for (let i = 0; i < items.length; i++) {
let item = items[i];
if (item.name === 'node_modules' || item.name === '.git') continue;
let full = path.join(dir, item.name);
if (item.isDirectory()) {
let sub = await listProjectFiles(full);
for (let j = 0; j < sub.length; j++) {
files.push(path.join(item.name, sub[j]));
}
} else {
files.push(item.name);
}
}
return files;
}
async function removeNoiseInProject(dir) {
let files = await listProjectFiles(dir);
let changed = [];
for (let i = 0; i < files.length; i++) {
if (files[i].indexOf('.env') !== -1 || files[i].indexOf('.gitignore') !== -1) continue;
if (files[i].indexOf('package-lock.json') !== -1) continue;
let full = path.join(dir, files[i]);
let text = await fs.promises.readFile(full, 'utf8');
let clean = removeNoiseText(text);
if (text !== clean) {
await fs.promises.writeFile(full, clean, 'utf8');
changed.push(files[i]);
}
}
return changed;
}
async function cleanProject(dir) {
let files = await listProjectFiles(dir);
for (let i = 0; i < files.length; i++) {
let name = path.basename(files[i]);
if (files[i] === 'package.json' || name === '.gitignore') continue;
if (name.indexOf('.env') === 0) continue;
await fs.promises.rm(path.join(dir, files[i]), { recursive: true, force: true });
}
}
module.exports = {
writeFileSync,
readFileSync,
editFileSync,
deleteTextSync,
removeNoiseSync,
copyFileSync,
createDirSync,
deleteDirSync,
removeNoiseInProjectSync,
listProjectFilesSync,
cleanProjectSync,
writeFile,
readFile,
editFile,
deleteText,
removeNoise,
copyFile,
createDir,
deleteDir,
removeNoiseInProject,
listProjectFiles,
cleanProject,
};