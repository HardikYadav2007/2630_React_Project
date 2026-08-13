function Shop(){
    const products = [
        { id: 1, name: 'Chocolate', price: '$40' },
        { id: 2, name: 'Britania Biscuit', price: '$45' },
        { id: 3, name: 'Nacho Chips', price: '$59' },
        { id: 4, name: 'Pepsi', price: '$80' },
        { id: 5, name: 'Coca Cola', price: '$99'},
        { id: 6, name: 'Biscuit', price: '$39' },
        { id: 7, name: 'Panner(100g)', price: '$79' },
        { id: 8, name: 'Milk(500ml)', price: '$45' },
    ];

    return(
        <div>
            <h1 style={{paddingLeft:'10px'}}>Shop</h1>
            <ul className="product-list">
                {products.map((item)=>(
                    <li className="products">
                        <h2>{item.name}</h2>
                        <p>{item.price}</p>
                        <button>Buy Now</button>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Shop;