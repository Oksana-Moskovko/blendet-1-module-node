import { PATH_FILES_DIR } from '../constants/products.js'
import { readProducts } from '../utils/readProducts.js';
import fs from 'node:fs/promises';
import path from 'node:path'

export const createProductsFiles = async () => {
    const array = await readProducts();

     for (let index = 0; index < array.length; index++) {
         const nameDocyment = array[index].name.toLowerCase().split(" ").join("-");
         const filePath = path.join(PATH_FILES_DIR, `${nameDocyment}.json`);
         const product = JSON.stringify(array[index], null, 2)
        // console.log(nameDocyment);
        // console.log(product);
        
        
        await fs.writeFile(filePath, product)
        .then(() => console.log('OK'))
        .catch((error) => console.error(error)); 
    }

}

createProductsFiles()
    

