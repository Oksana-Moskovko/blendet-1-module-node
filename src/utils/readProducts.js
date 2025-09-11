import { PATH_DB } from '../constants/products.js'
import fs from 'node:fs/promises';

export const readProducts = async () => {
    try {
        const data = await fs.readFile(PATH_DB, { encoding: 'utf-8' });
        return JSON.parse(data);
    } catch (err) {
        console.log("Помилка читання файлу:", err);
    }
};