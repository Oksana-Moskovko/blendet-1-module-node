import { PATH_DB } from '../constants/products.js'
import fs from 'node:fs/promises';

export const writeProducts = async (data) => {
  try {
    const dataToString = JSON.stringify(data, null, 2)
    fs.writeFile(PATH_DB, dataToString, 'utf8');
  } catch (err) {
    console.error('Помилка запису у файл:', err);
  }
};