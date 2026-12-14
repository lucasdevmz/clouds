import { useState } from "react";
import { PRODUCTS, STORE_INFO } from "./data/products";
import "./App.css";

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  sizes: string[];
  image: string;
  badge?: string;
}

interface CartItem {
  key: string;
  id: number;
  name: string;
  price: number;
  size: string;
  image: string;
  qty: number;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [selectedSizes, setSelectedSizes] = useState<Record<number, string>>({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>("");
  const [deliveryZone, setDeliveryZone] = useState<string>("");

  const categories = ["Todos", ...new Set(PRODUCTS.map((p) => p.category))];

  const filteredProducts =
    selectedCategory === "Todos"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const formatPrice = (value: number): string => {
    return value.toLocaleString("pt-AO") + " " + STORE_INFO.currency;
  };

  const handleSizeSelect = (productId: number, size: string) => {
    setSelectedSizes((prev) => ({ ...prev, [productId]: size }));
  };

  const addToCart = (product: Product) => {
    const chosenSize = selectedSizes[product.id] || product.sizes[0];
    const itemKey = `${product.id}-${chosenSize}`;

    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.key === itemKey);
      if (existing) {
        return prevCart.map((item) =>
          item.key === itemKey ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [
        ...prevCart,
        {
          key: itemKey,
          id: product.id,
          name: product.name,
          price: product.price,
          size: chosenSize,
          image: product.image,
          qty: 1
        }
      ];
    });

    setIsCartOpen(true);
  };

  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const totalItems = cart.reduce((acc, item) => acc + item.qty, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const sendWhatsAppOrder = () => {
    if (cart.length === 0) return;

    const lines = cart.map(
      (item) =>
        `• ${item.qty}x ${item.name} (Tam: *${item.size}*) - ${formatPrice(
          item.price * item.qty
        )}`
    );

    const message = [
      `Olá *${STORE_INFO.name}*! Gostaria de fazer o seguinte pedido pelo catálogo:`,
      "",
      ...lines,
      "",
      `*Total Estimado:* ${formatPrice(totalPrice)}`,
      customerName ? `*Nome:* ${customerName}` : "",
      deliveryZone ? `*Zona de Entrega (Luanda):* ${deliveryZone}` : "",
      "",
      "Aguardo confirmação de disponibilidade!"
    ]
      .filter(Boolean)
      .join("\n");

    const url = `https://wa.me/${STORE_INFO.whatsapp}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, "_blank");
  };

  return (
    <div className="app">
      {/* Cabeçalho */}
      <header className="header">
        <div className="header-content">
          <div>
            <h1 className="store-title">{STORE_INFO.name}</h1>
            <p className="store-subtitle">
              {STORE_INFO.handle} • {STORE_INFO.location}
            </p>
          </div>
          <button
            className="cart-trigger"
            onClick={() => setIsCartOpen(true)}
            aria-label="Abrir Sacola"
          >
            🛍️ Sacola <span className="badge-count">{totalItems}</span>
          </button>
        </div>
      </header>

      {/* Filtro de Categorias */}
      <nav className="categories">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${
              selectedCategory === cat ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </nav>

      {/* Grelha de Produtos */}
      <main className="container">
        <div className="products-grid">
          {filteredProducts.map((product) => {
            const activeSize = selectedSizes[product.id] || product.sizes[0];
            return (
              <div key={product.id} className="product-card">
                <div className="image-wrapper">
                  <img src={product.image} alt={product.name} loading="lazy" />
                  {product.badge && (
                    <span className="product-badge">{product.badge}</span>
                  )}
                </div>

                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h2 className="product-name">{product.name}</h2>
                  <p className="product-price">{formatPrice(product.price)}</p>

                  {/* Seletor de Tamanho */}
                  <div className="size-selector">
                    <span className="size-label">Tamanho:</span>
                    <div className="size-options">
                      {product.sizes.map((size) => (
                        <button
                          key={size}
                          className={`size-btn ${
                            activeSize === size ? "selected" : ""
                          }`}
                          onClick={() => handleSizeSelect(product.id, size)}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    className="add-btn"
                    onClick={() => addToCart(product)}
                  >
                    + Adicionar à Sacola
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>

      {/* Carrinho / Sacola Lateral */}
      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
          <aside className="cart-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="cart-header">
              <h3>A Sua Sacola ({totalItems})</h3>
              <button
                className="close-btn"
                onClick={() => setIsCartOpen(false)}
              >
                ✕
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>A sua sacola está vazia.</p>
                <span>Escolha uma peça no catálogo para começar.</span>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div key={item.key} className="cart-item">
                      <img src={item.image} alt={item.name} />
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <span className="cart-item-size">
                          Tamanho: <strong>{item.size}</strong>
                        </span>
                        <p className="cart-item-price">
                          {formatPrice(item.price * item.qty)}
                        </p>
                      </div>
                      <div className="qty-controls">
                        <button onClick={() => updateQty(item.key, -1)}>
                          -
                        </button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.key, 1)}>
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Dados Opcionais de Entrega */}
                <div className="checkout-fields">
                  <input
                    type="text"
                    placeholder="Seu nome (opcional)"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Bairro / Zona em Luanda (ex: Talatona, Kilamba)"
                    value={deliveryZone}
                    onChange={(e) => setDeliveryZone(e.target.value)}
                  />
                </div>

                <div className="cart-footer">
                  <div className="total-row">
                    <span>Total:</span>
                    <strong>{formatPrice(totalPrice)}</strong>
                  </div>
                  <button
                    className="whatsapp-btn"
                    onClick={sendWhatsAppOrder}
                  >
                    Finalizar Pedido no WhatsApp
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
