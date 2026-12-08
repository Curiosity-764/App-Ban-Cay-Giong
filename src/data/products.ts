export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    stock: number;
    unit: string;
    category: string;
    subCategory?: string;
    onSale? : boolean;
    percentage? : number;
}



  