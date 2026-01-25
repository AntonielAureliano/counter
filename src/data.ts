import type { Product } from "./types/Product";
import pizza from "./assets/pizza.jpg";

export const product: Product[] = [
    {id:1, imgSrc: pizza, productText: 'Calabresa', productPrice: 19.99},
    {id:2, imgSrc: pizza, productText: 'Portuguesa', productPrice: 9.99},
    {id:3, imgSrc: pizza, productText: 'Frango com Catupiry', productPrice: 12.99},
    {id:4, imgSrc: pizza, productText: '4 queijos', productPrice: 14.99},
    {id:5, imgSrc: pizza, productText: 'Atum', productPrice: 4.99},
    {id:6, imgSrc: pizza, productText: 'Baiana', productPrice: 1.99},
]