import type { Product } from "../../types/product";

export const ItemCard = (product: Product) => {
    <div>
        <img src={product.imgSrc} alt={product.imgAlt} />
        <p>{product.productText}</p>
        <p>{product.productPrice}</p>
    </div>
}