import { products } from './data'

export default function ProductDetail({ id }) {
    const product = products.find(p => p.ProductID === Number.parseInt(id, 10))

    if (!product) {
        return <p>Product not found.</p>
    }

    return (
        <div>
            <h2>{product.ProductName}</h2>
            <p>{product.ProductDescription}</p>
            <p>Price: ${product.ProductPrice}</p>
        </div>
    )
}


