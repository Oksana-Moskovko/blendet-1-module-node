import { readProducts } from '../utils/readProducts.js';

export const getUniqueCategories = async () => {
    const array = await readProducts();
    
    const categories = array.map(product => product.category);
    const uniqueCategories = Array.from(new Set(categories));
    // console.log(uniqueCategories);
    return uniqueCategories;
}

getUniqueCategories()