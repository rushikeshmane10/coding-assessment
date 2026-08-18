const fs = require('fs/promises');
const path = require('path');

const DATA_PATH = path.join(__dirname, '../../../data/items.json');

const changeListeners = [];

function notifyChange() {
  changeListeners.forEach((fn) => fn());
}

function onItemsChanged(fn) {
  changeListeners.push(fn);
}

async function readItems() {
  const raw = await fs.readFile(DATA_PATH, 'utf-8');
  return JSON.parse(raw);
}

async function writeItems(data) {
  await fs.writeFile(DATA_PATH, JSON.stringify(data, null, 2));
  notifyChange();
}

async function getItemsStat() {
  return fs.stat(DATA_PATH);
}

module.exports = { readItems, writeItems, onItemsChanged, getItemsStat, DATA_PATH };
