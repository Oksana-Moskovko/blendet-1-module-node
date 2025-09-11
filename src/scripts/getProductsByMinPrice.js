import { readProducts } from "../utils/readProducts.js"

export const getProductsByMinPrice = async (minPrice) => {
    const array = await readProducts();
    const filterArrey = array.filter(({ price }) => price >= minPrice);
    console.log(filterArrey);
    }

getProductsByMinPrice(800)