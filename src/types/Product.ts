import type { ReactNode } from "react";

export type Product = {
    id: number,
    imgSrc: string,
    imgAlt: string,
    productText: string,
    productPrice: number,

}

export type ButtonProps = {
    handle: () => void,
    children: ReactNode;
};