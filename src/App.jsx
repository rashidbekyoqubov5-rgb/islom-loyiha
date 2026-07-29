import "./App.css";

const products = [
  { title: 'Fancy Product', price: '$40.00 - $80.00', action: 'View options' },
  { title: 'Special Item', price: '$18.00', badge: 'Sale', rating: 5, action: 'Add to cart' },
  { title: 'Sale Item', price: '$25.00', oldPrice: '$50.00', badge: 'Sale', action: 'Add to cart' },
  { title: 'Popular Item', price: '$40.00', rating: 5, action: 'Add to cart' },
  { title: 'Sale Item', price: '$25.00', oldPrice: '$50.00', badge: 'Sale', action: 'Add to cart' },
  { title: 'Fancy Product', price: '$120.00 - $280.00', action: 'View options' },
  { title: 'Special Item', price: '$18.00', rating: 5, action: 'Add to cart' },
  { title: 'Popular Item', price: '$40.00', rating: 5, action: 'Add to cart' }
];

function App() {
  return (
    <div className="shop-app">
      <header className="hero">
        <div className="hero-inner">
          <span className="brand">owirviev</span>
          <nav>
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#shop">Shop</a>
          </nav>
        </div>
        <div className="hero-copy">
          <h1>Shop in style</h1>
          <p>With this shop homepage template</p>
        </div>
      </header>

      <main className="product-grid" id="shop">
        {products.map((product) => (
          <article key={product.title + product.price} className="product-card">
            <div className="product-image">
              {product.badge && <span className="badge">{product.badge}</span>}
            </div>
            <div className="product-details">
              <h2>{product.title}</h2>
              <div className="product-pricing">
                {product.oldPrice && <span className="old-price">{product.oldPrice}</span>}
                <span className="price">{product.price}</span>
              </div>
              {product.rating && (
                <div className="rating">{Array.from({ length: product.rating }).map((_, i) => '★')}</div>
              )}
              <button>{product.action}</button>
            </div>
          </article>
        ))}
      </main>
    </div>
  );
}

export default App;
