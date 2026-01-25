import type { Product } from "../../types/Product";

import styles from "./ItemCard.module.css";

export const ItemCard = ({imgSrc, productText, productPrice }: Product) => {
    return (
        <div className={styles.card}>
            <img src={imgSrc} alt={productText} />
            <div className={styles.cardinfo}>
                <p className={styles.cardText}>{productText}</p>
                <p className={styles.cardPrice}>R${productPrice}</p>
            </div>
        </div>
    )
}