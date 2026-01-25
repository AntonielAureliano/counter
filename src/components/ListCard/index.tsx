import { product } from "../../data";
import { Button } from "../Button";
import { ItemCard } from "../ItemCard";
import { useState } from "react";
import type { Product } from "../../types/Product";

import styles from './ListCard.module.css';

export const ListCard = () => {
    const [cart, setCart] = useState<Product[]>([]);
    const [total, setTotal] = useState(0);

    const handleAddCart = (item: Product) => {
        setCart(prev => [...prev, item]);
        setTotal(prev => prev + item.productPrice);
    }

    const handleToClean = () => {
        setCart([]);
    }

    return (
        <div>
            <div className={styles.listCardGrid}>
                {product.map(item => (
                    <div key={item.id}>
                        <ItemCard {...item} />
                        <Button 
                            handle={() => handleAddCart(item)}
                        >
                            Adicionar ao Carrinho
                        </Button>
                    </div>
                ))}
            </div>
            {
                cart.length > 0
                &&
                <div className={styles.listCardCart}>
                    <h1>Carrinho</h1>
                    <div className={styles.listCardGrid}>
                        {cart.map(item => (
                            <div key={item.id}>
                                <ItemCard {...item} />                            
                            </div>
                        ))}
                    </div>
                    <p>Total: R${total}</p>
                    <Button
                        handle={handleToClean}
                    >
                        Limpar Carrinho
                    </Button>
                </div>
            }
        </div>
    )
}