import { readProducts } from '../utils/readProducts.js';
import { getUniqueCategories } from './getUniqueCategories.js';

export const groupProductsByCategories = async () => {
    const products = await readProducts();
    const categories = await getUniqueCategories();
    // console.log(categories);
    // console.log(products); 

    const grouped = {};

     for (const category of categories) {
        grouped[category] = products
            .filter(prodyct => prodyct.category === category)
            .map(product => product.name);
    }

    return console.log(grouped);
}

groupProductsByCategories()