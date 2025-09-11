import { createFakeProduct } from '../utils/createFakeProduct.js';
import { readProducts } from '../utils/readProducts.js';
import { writeProducts } from '../utils/writeProducts.js';

export const generateProducts = async (count) => {
    const array = await readProducts();
    
    for (let i = 0; i < count; i += 1) {
        const product = createFakeProduct();
        array.push(product);
    }

    console.table(array);
    await writeProducts(array)
    console.log(`Genereted ${count} products!`);
}

 generateProducts(5)