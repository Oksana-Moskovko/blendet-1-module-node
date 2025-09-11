import { readProducts } from '../utils/readProducts.js';
import { writeProducts } from '../utils/writeProducts.js';

export const modifyProducts = async () => {
    const array = await readProducts();
    
    const newArrayModifyProducts = array.map(product => ({
        name: product.name,
        price: product.price,
        category: product.category,
    }));
    
    console.log(modifyProducts);
    await writeProducts(newArrayModifyProducts)
}

modifyProducts()