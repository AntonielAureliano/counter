import type { ButtonProps } from "../../types/Product";

import styles from "./Button.module.css";



export const Button = ({handle, children}: ButtonProps) => {
    return (
        <button className={styles.button} onClick={handle}>
            {children}
        </button>
    )
}