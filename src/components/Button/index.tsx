import type { ReactNode } from "react";

import styles from "./Button.module.css";

type ButtonProps = {
    handle: () => void,
    children: ReactNode;
};

export const Button = ({handle, children}: ButtonProps) => {
    return (
        <button className={styles.button} onClick={handle}>
            {children}
        </button>
    )
}