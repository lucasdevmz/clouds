
import { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { PRODUCTS, STORE_INFO } from "./data/products";
import type { Product } from "./data/products";
import "./App.css";

interface SelectedOption {
  color: string;
  size: string;
}

interface CartItem {
  key: string;
  id: number;
  name: string;
  color: string;
  size: string;
  price: number;
  image: string;
  qty: number;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [selectedOptions, setSelectedOptions] = useState<
    Record<number, SelectedOption>
  >({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>("");
  const [deliveryZone, setDeliveryZone] = useState<string>("");

  const categories = [
    "Todos",
    ...new Set(PRODUCTS.map((p) => p.category)),
  ];

  const filteredProducts =
    selectedCategory === "Todos"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const formatPrice = (value: number): string => {
    return value.toLocaleString("pt-MZ") + " " + STORE_INFO.currency;
  };

  // Obtém a cor actualmente seleccionada.
  const getSelectedColor = (product: Product, color?: string) => {
    if (!product.variants?.length) return undefined;

    return (
      product.variants.find((variant) => variant.color === color) ||
      product.variants[0]
    );
  };

  // Obtém a opção completa do produto.
  const getSelectedOption = (product: Product) => {
    const selection = selectedOptions[product.id];

    const colorVariant = getSelectedColor(
      product,
      selection?.color
    );

    if (colorVariant) {
      const selectedSize =
        colorVariant.sizes.find(
          (size) => size.label === selection?.size
        ) || colorVariant.sizes[0];

      return {
        color: colorVariant.color,
        size: selectedSize?.label || "",
        price: selectedSize?.price ?? product.price,
        image: colorVariant.image,
      };
    }

    const selectedSize =
      product.sizes?.includes(selection?.size || "")
        ? selection!.size
        : product.sizes?.[0] || "";

    return {
      color: "",
      size: selectedSize,
      price: product.price,
      image: product.image,
    };
  };

  // Actualiza a cor seleccionada.
  const handleColorSelect = (
    productId: number,
    color: string,
    product: Product
  ) => {
    const variant = product.variants?.find(
      (item) => item.color === color
    );

    setSelectedOptions((prev) => ({
      ...prev,
      [productId]: {
        color,
        size: variant?.sizes[0]?.label || "",
      },
    }));
  };

  // Actualiza o tamanho seleccionado.
  const handleSizeSelect = (
    productId: number,
    size: string
  ) => {
    setSelectedOptions((prev) => ({
      ...prev,
      [productId]: {
        ...prev[productId],
        size,
      },
    }));
  };

  // Adiciona o produto com a cor e tamanho escolhidos.
  const addToCart = (product: Product) => {
    const option = getSelectedOption(product);

    const itemKey = `${product.id}-${option.color}-${option.size}`;

    setCart((prevCart) => {
      const existing = prevCart.find(
        (item) => item.key === itemKey
      );

      if (existing) {
        return prevCart.map((item) =>
          item.key === itemKey
            ? { ...item, qty: item.qty + 1 }
            : item
        );
      }

      return [
        ...prevCart,
        {
          key: itemKey,
          id: product.id,
          name: product.name,
          color: option.color,
          size: option.size,
          price: option.price,
          image: option.image,
          qty: 1,
        },
      ];
    });

    setIsCartOpen(true);
  };

  // Actualiza a quantidade dos produtos na sacola.
  const updateQty = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const totalItems = cart.reduce(
    (acc, item) => acc + item.qty,
    0
  );

  const totalPrice = cart.reduce(
    (acc, item) => acc + item.price * item.qty,
    0
  );

  // Envia a encomenda pelo WhatsApp.
  const sendWhatsAppOrder = () => {
    if (cart.length === 0) return;

    const lines = cart.map((item) => {
      const details = [
        item.color ? `Cor: ${item.color}` : "",
        item.size ? `Tamanho: ${item.size}` : "",
      ]
        .filter(Boolean)
        .join(" | ");

      return (
        `• ${item.qty}x ${item.name}` +
        (details ? ` (${details})` : "") +
        ` - ${formatPrice(item.price * item.qty)}`
      );
    });

    const message = [
      `Olá *${STORE_INFO.name}*! Gostaria de fazer o seguinte pedido pelo catálogo:`,
      "",
      ...lines,
      "",
      `*Total Estimado:* ${formatPrice(totalPrice)}`,
      customerName ? `*Nome:* ${customerName}` : "",
      deliveryZone ? `*Zona de Entrega:* ${deliveryZone}` : "",
      "",
      "Aguardo confirmação de disponibilidade!",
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
            <ShoppingBag size={20} strokeWidth={1.8} />
            <span className="badge-count">{totalItems}</span>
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
            const option = getSelectedOption(product);

            const activeVariant = getSelectedColor(
              product,
              option.color
            );

            const availableSizes = activeVariant
              ? activeVariant.sizes
              : (product.sizes || []).map((size) => ({
                  label: size,
                  price: product.price,
                }));

            return (
              <div key={product.id} className="product-card">
                <div className="image-wrapper">
                  <img
                    src={option.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  {product.badge && (
                    <span className="product-badge">
                      {product.badge}
                    </span>
                  )}
                </div>

                <div className="product-info">
                  <span className="product-category">
                    {product.category}
                  </span>

                  <h2 className="product-name">
                    {product.name}
                  </h2>

                  <p className="product-price">
                    {formatPrice(option.price)}
                  </p>

                  {/* Selecção de Cores */}
                  {product.variants &&
                    product.variants.length > 0 && (
                      <div className="size-selector">
                        <span className="size-label">
                          Cor: <strong>{option.color}</strong>
                        </span>

                        <div className="size-options">
                          {product.variants.map((variant) => (
                            <button
                              key={variant.color}
                              className={`size-btn ${
                                option.color === variant.color
                                  ? "selected"
                                  : ""
                              }`}
                              onClick={() =>
                                handleColorSelect(
                                  product.id,
                                  variant.color,
                                  product
                                )
                              }
                            >
                              {variant.color}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                  {/* Selecção de Tamanhos */}
                  {availableSizes.length > 0 && (
                    <div className="size-selector">
                      <span className="size-label">
                        Tamanho: <strong>{option.size}</strong>
                      </span>

                      <div className="size-options">
                        {availableSizes.map((size) => (
                          <button
                            key={size.label}
                            className={`size-btn ${
                              option.size === size.label
                                ? "selected"
                                : ""
                            }`}
                            onClick={() =>
                              handleSizeSelect(
                                product.id,
                                size.label
                              )
                            }
                          >
                            {size.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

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
        <div
          className="cart-overlay"
          onClick={() => setIsCartOpen(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(e) => e.stopPropagation()}
          >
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
                <span>
                  Escolha uma peça no catálogo para começar.
                </span>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div key={item.key} className="cart-item">
                      <img
                        src={item.image}
                        alt={item.name}
                      />

                      <div className="cart-item-details">
                        <h4>{item.name}</h4>

                        {item.color && (
                          <span className="cart-item-size">
                            Cor: <strong>{item.color}</strong>
                          </span>
                        )}

                        {item.size && (
                          <span className="cart-item-size">
                            Tamanho: <strong>{item.size}</strong>
                          </span>
                        )}

                        <p className="cart-item-price">
                          {formatPrice(item.price * item.qty)}
                        </p>
                      </div>

                      <div className="qty-controls">
                        <button
                          onClick={() =>
                            updateQty(item.key, -1)
                          }
                        >
                          -
                        </button>

                        <span>{item.qty}</span>

                        <button
                          onClick={() =>
                            updateQty(item.key, 1)
                          }
                        >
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
                    onChange={(e) =>
                      setCustomerName(e.target.value)
                    }
                  />

                  <input
                    type="text"
                    placeholder="Bairro / Zona de entrega"
                    value={deliveryZone}
                    onChange={(e) =>
                      setDeliveryZone(e.target.value)
                    }
                  />
                </div>

                <div className="cart-footer">
                  <div className="total-row">
                    <span>Total:</span>
                    <strong>
                      {formatPrice(totalPrice)}
                    </strong>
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

      {/* Rodapé da Loja + Assinatura Comercial */}
      <footer className="store-footer">
        <div className="footer-content">
          <div className="footer-store">
            <strong>{STORE_INFO.name}</strong>

            <span>
              {STORE_INFO.location} • Pedidos directos pelo WhatsApp
            </span>
          </div>

          <a
            href={`https://wa.me/${STORE_INFO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-whatsapp-link"
          >
            Falar com a loja
          </a>

          <div className="footer-divider" />

          <p className="footer-credit">
            Catálogo criado por{" "}
            <a
              href={`https://wa.me/${STORE_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Lucas M. Alface
            </a>
            {" · "}© {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
