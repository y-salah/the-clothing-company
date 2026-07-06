import { useEffect, useMemo, useState } from "react";
import "./App.css";

const imageModules = import.meta.glob("./assets/*.{jpg,jpeg,png}", {
  eager: true,
  query: "?url",
  import: "default",
});

function img(fileName) {
  return imageModules[`./assets/${fileName}`];
}

const allSizes = ["XS", "S", "M", "L", "XL"];

const products = [
  { id: 1, name: "Classic Cotton T-Shirt", gender: "Men", category: "T-Shirts", color: "White", material: "Cotton", price: 29, salePrice: 23, sale: true, sizes: ["XS", "S", "M", "L", "XL"], image: "Classic Cotton T-Shirt.jpg", description: "A soft everyday cotton T-shirt made for simple, comfortable styling." },
  { id: 2, name: "Relaxed Fit T-Shirt", gender: "Men", category: "T-Shirts", color: "Black", material: "Cotton", price: 34, sale: false, sizes: ["S", "M", "L", "XL"], image: "Relaxed Fit T-Shirt.jpg", description: "A relaxed cotton T-shirt with an easy fit for everyday wear." },
  { id: 3, name: "Everyday Hoodie", gender: "Men", category: "Hoodies", color: "Green", material: "Fleece", price: 64, salePrice: 51, sale: true, sizes: ["S", "M", "L"], image: "Everyday Hoodie.jpg", description: "A comfortable fleece hoodie designed for casual daily outfits." },
  { id: 4, name: "Zip-Up Hoodie", gender: "Men", category: "Hoodies", color: "Beige", material: "Fleece", price: 72, sale: false, sizes: ["XS", "S", "M", "L", "XL"], image: "Zip-Up Hoodie.jpg", description: "A practical zip-up hoodie with a clean everyday look." },
  { id: 5, name: "Cable Knit Sweater", gender: "Men", category: "Sweaters", color: "Brown", material: "Wool", price: 89, sale: false, sizes: ["M", "L", "XL"], image: "Cable Knit Sweater.jpg", description: "A warm cable knit sweater with a classic textured design." },
  { id: 6, name: "Crewneck Sweater", gender: "Men", category: "Sweaters", color: "Blue", material: "Wool", price: 78, salePrice: 62, sale: true, sizes: ["S", "M", "L", "XL"], image: "Crewneck Sweater.jpg", description: "A soft crewneck sweater that balances comfort and style." },
  { id: 7, name: "Slim Chino Pants", gender: "Men", category: "Pants", color: "Beige", material: "Cotton", price: 69, sale: false, sizes: ["S", "M", "L"], image: "Slim Chino Pants.jpg", description: "Slim chino pants made for a polished everyday outfit." },
  { id: 8, name: "Relaxed Cargo Pants", gender: "Men", category: "Pants", color: "Black", material: "Cotton", price: 82, salePrice: 66, sale: true, sizes: ["M", "L", "XL"], image: "Relaxed Cargo Pants.jpg", description: "Relaxed cargo pants with practical pockets and a casual fit." },
  { id: 9, name: "Denim Jacket", gender: "Men", category: "Jackets", color: "Blue", material: "Denim", price: 98, sale: false, sizes: ["S", "M", "L", "XL"], image: "Denim Jacket.jpg", description: "A classic denim jacket designed for layering across seasons." },
  { id: 10, name: "Lightweight Jacket", gender: "Men", category: "Jackets", color: "Blue", material: "Polyester", price: 112, salePrice: 90, sale: true, sizes: ["S", "M", "L"], image: "Lightweight Jacket.jpg", description: "A lightweight jacket for comfortable everyday protection." },

  { id: 11, name: "Essential Cotton T-Shirt", gender: "Women", category: "T-Shirts", color: "White", material: "Cotton", price: 28, sale: false, sizes: ["XS", "S", "M", "L"], image: "Women Essential Cotton T-Shirt.jpg", description: "A simple cotton T-shirt designed for easy everyday outfits." },
  { id: 12, name: "Relaxed Fit T-Shirt", gender: "Women", category: "T-Shirts", color: "Black", material: "Cotton", price: 35, salePrice: 28, sale: true, sizes: ["XS", "S", "M", "L", "XL"], image: "Women Relaxed Fit T-Shirt.jpg", description: "A relaxed-fit T-shirt with soft fabric and casual comfort." },
  { id: 13, name: "Everyday Hoodie", gender: "Women", category: "Hoodies", color: "Blue", material: "Fleece", price: 66, sale: false, sizes: ["XS", "S", "M"], image: "Women Everyday Hoodie.jpg", description: "A cozy hoodie made for relaxed everyday wear." },
  { id: 14, name: "Zip-Up Hoodie", gender: "Women", category: "Hoodies", color: "Green", material: "Fleece", price: 74, salePrice: 59, sale: true, sizes: ["S", "M", "L", "XL"], image: "Women Zip-Up Hoodie.jpg", description: "A versatile zip-up hoodie with a soft, comfortable feel." },
  { id: 15, name: "Ribbed Knit Sweater", gender: "Women", category: "Sweaters", color: "Brown", material: "Wool", price: 84, sale: false, sizes: ["XS", "S", "M", "L"], image: "Women Ribbed Knit Sweater.jpg", description: "A ribbed knit sweater with a warm texture and modern fit." },
  { id: 16, name: "Oversized Sweater", gender: "Women", category: "Sweaters", color: "Beige", material: "Wool", price: 92, salePrice: 74, sale: true, sizes: ["S", "M", "L", "XL"], image: "Women Oversized Sweater.jpg", description: "An oversized sweater designed for comfort and easy layering." },
  { id: 17, name: "Straight-Leg Pants", gender: "Women", category: "Pants", color: "Black", material: "Polyester", price: 76, sale: false, sizes: ["XS", "S", "M", "L"], image: "Women Straight-Leg Pants.jpg", description: "Straight-leg pants with a clean shape for everyday styling." },
  { id: 18, name: "Wide-Leg Pants", gender: "Women", category: "Pants", color: "Beige", material: "Polyester", price: 88, salePrice: 70, sale: true, sizes: ["S", "M", "L"], image: "Women Wide-Leg Pants.jpg", description: "Comfortable wide-leg pants with a modern relaxed silhouette." },
  { id: 19, name: "Denim Jacket", gender: "Women", category: "Jackets", color: "Blue", material: "Denim", price: 99, sale: false, sizes: ["XS", "S", "M", "L"], image: "Women Denim Jacket.jpg", description: "A timeless denim jacket for casual layering." },
  { id: 20, name: "Lightweight Jacket", gender: "Women", category: "Jackets", color: "Black", material: "Polyester", price: 108, salePrice: 86, sale: true, sizes: ["S", "M", "L", "XL"], image: "Women Lightweight Jacket.jpg", description: "A lightweight jacket designed for easy everyday movement." },
];

const filterOptions = {
  gender: ["Men", "Women"],
  category: ["T-Shirts", "Hoodies", "Sweaters", "Pants", "Jackets"],
  size: allSizes,
  color: ["Blue", "Black", "White", "Beige", "Green", "Brown"],
  material: ["Cotton", "Denim", "Fleece", "Polyester", "Wool"],
  price: ["Under $30", "$30–$60", "$60–$100", "Over $100"],
};

function App() {
  const [page, setPage] = useState("shop");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [filters, setFilters] = useState({ gender: [], category: [], size: [], color: [], material: [], price: [] });
  const [saleOnly, setSaleOnly] = useState(false);
  const [selectedSizes, setSelectedSizes] = useState({});
  const [cart, setCart] = useState([]);
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");

  useEffect(() => {
    if (!message) return;

    const timer = setTimeout(() => {
      setMessage("");
      setMessageType("");
    }, 5000);

    return () => clearTimeout(timer);
  }, [message]);

  const [checkoutStep, setCheckoutStep] = useState("cart");
  const [info, setInfo] = useState({ name: "", email: "", address: "", city: "", province: "", postal: "", country: "Canada" });
  const [payment, setPayment] = useState({ cardName: "", cardNumber: "", expiry: "", cvv: "" });
  const [errors, setErrors] = useState({});
  const [surveyDone, setSurveyDone] = useState(false);
  const [survey, setSurvey] = useState({ rating: "", easy: "", comment: "" });

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const price = p.sale ? p.salePrice : p.price;
      const priceMatch =
        filters.price.length === 0 ||
        filters.price.some((range) =>
          range === "Under $30" ? price < 30 :
          range === "$30–$60" ? price >= 30 && price <= 60 :
          range === "$60–$100" ? price > 60 && price <= 100 :
          price > 100
        );

      return (
        (!saleOnly || p.sale) &&
        (filters.gender.length === 0 || filters.gender.includes(p.gender)) &&
        (filters.category.length === 0 || filters.category.includes(p.category)) &&
        (filters.size.length === 0 || filters.size.some((s) => p.sizes.includes(s))) &&
        (filters.color.length === 0 || filters.color.includes(p.color)) &&
        (filters.material.length === 0 || filters.material.includes(p.material)) &&
        priceMatch
      );
    });
  }, [filters, saleOnly]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.quantity * item.finalPrice, 0);
  const tax = subtotal * 0.13;
  const total = subtotal + tax;

  function toggleFilter(group, value) {
    setFilters((prev) => ({
      ...prev,
      [group]: prev[group].includes(value)
        ? prev[group].filter((v) => v !== value)
        : [...prev[group], value],
    }));
  }

  function clearFilters() {
    setFilters({ gender: [], category: [], size: [], color: [], material: [], price: [] });
    setSaleOnly(false);
  }

  function addToCart(product) {
    const size = selectedSizes[product.id];
    if (!size) {
      setMessage("Please select an available size before adding this item to your cart.");
      setMessageType("error");
      return;
    }

    const finalPrice = product.sale ? product.salePrice : product.price;
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id && item.size === size ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, size, quantity: 1, finalPrice }];
    });
    setMessage(`${product.name} in size ${size} was added to your cart.`);
    setMessageType("success");
  }

  function updateQuantity(index, quantity) {
    setCart((prev) => prev.map((item, i) => i === index ? { ...item, quantity: Math.max(1, quantity) } : item));
  }

  function removeItem(index) {
    const removedItem = cart[index];
    setCart((prev) => prev.filter((_, i) => i !== index));
    setMessage(`${removedItem.name} was removed from your cart.`);
    setMessageType("success");
  }

  function validateInfo() {
    const next = {};
    if (!info.name.trim()) next.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(info.email)) next.email = "Enter a valid email address, such as name@example.com.";
    if (!info.address.trim()) next.address = "Street address is required.";
    if (!info.city.trim()) next.city = "City is required.";
    if (!info.province.trim()) next.province = "Province is required.";
    if (!info.postal.trim()) next.postal = "Postal code is required.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function validatePayment() {
    const next = {};
    if (!payment.cardName.trim()) next.cardName = "Cardholder name is required.";
    if (!/^\d{12,19}$/.test(payment.cardNumber.replaceAll(" ", ""))) next.cardNumber = "Enter a valid card number using 12 to 19 digits.";
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(payment.expiry)) next.expiry = "Use MM/YY format.";
    if (!/^\d{3,4}$/.test(payment.cvv)) next.cvv = "Enter a 3 or 4 digit CVV.";
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function completeOrder() {
    if (!validatePayment()) return;
    setCheckoutStep("confirmation");
    setCart([]);
  }

  return (
    <>
      <nav className="navbar">
        <button className="brand" onClick={() => { setPage("shop"); setSelectedProduct(null); }}>
          <span className="brand-icon">👕</span>
          <span>The Clothing Company</span>
        </button>

        <div className="nav-center">
          <button className={page === "shop" ? "active" : ""} onClick={() => { setPage("shop"); setSelectedProduct(null); }}>Shop</button>
          <button className={page === "survey" ? "active" : ""} onClick={() => setPage("survey")}>Survey</button>
        </div>

        <button className="cart-link" onClick={() => { setPage("checkout"); setCheckoutStep("cart"); }}>
          🛒 Cart ({cartCount})
        </button>
      </nav>

      {message && (
        <div className={`status-message ${messageType}`}>
          {message}
        </div>
      )}

      {page === "shop" && !selectedProduct && (
        <main>
          <section className="hero">
            <div>
              <p className="eyebrow">Modern everyday clothing</p>
              <h1>Everyday Style, Made for You</h1>
              <p>Explore modern clothing designed for everyday comfort.</p>
              <p className="deal">Save 20% on selected styles!</p>
              <button className="primary-btn" onClick={() => setSaleOnly(true)}>Shop the Sale</button>
            </div>
          </section>

          <section className="shop-layout">
            <aside className="filters">
              <div className="filter-header">
                <h2>⚙ Filters</h2>
                <button onClick={clearFilters}>Clear All</button>
              </div>
              <p className="help-text">Choose filters to narrow the collection. Results update automatically.</p>

              {Object.entries(filterOptions).map(([group, values]) => (
                <div className="filter-group" key={group}>
                  <h3>{group.charAt(0).toUpperCase() + group.slice(1)}</h3>
                  {values.map((value) => (
                    <label key={value}>
                      <input
                        type="checkbox"
                        checked={filters[group].includes(value)}
                        onChange={() => toggleFilter(group, value)}
                      />
                      {value}
                    </label>
                  ))}
                </div>
              ))}
            </aside>

            <section className="products-section">
              <div className="section-heading">
                <div>
                  <h2>Shop All</h2>
                  <p>{filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found</p>
                </div>
                {saleOnly && <span className="sale-pill">Showing sale items</span>}
              </div>

              {filteredProducts.length === 0 ? (
                <div className="empty-state">No products match your selected filters. Try removing one or more filters.</div>
              ) : (
                <div className="product-grid">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      selectedSizes={selectedSizes}
                      setSelectedSizes={setSelectedSizes}
                      addToCart={addToCart}
                      openProduct={() => setSelectedProduct(product)}
                    />
                  ))}
                </div>
              )}
            </section>
          </section>
        </main>
      )}

      {page === "shop" && selectedProduct && (
        <ProductDetails
          product={selectedProduct}
          selectedSizes={selectedSizes}
          setSelectedSizes={setSelectedSizes}
          addToCart={addToCart}
          back={() => setSelectedProduct(null)}
        />
      )}

      {page === "checkout" && (
        <Checkout
          step={checkoutStep}
          setStep={setCheckoutStep}
          cart={cart}
          subtotal={subtotal}
          tax={tax}
          total={total}
          updateQuantity={updateQuantity}
          removeItem={removeItem}
          info={info}
          setInfo={setInfo}
          payment={payment}
          setPayment={setPayment}
          errors={errors}
          validateInfo={validateInfo}
          completeOrder={completeOrder}
          goShop={() => { setPage("shop"); setSelectedProduct(null); }}
          goSurvey={() => setPage("survey")}
        />
      )}

      {page === "survey" && (
        <Survey survey={survey} setSurvey={setSurvey} surveyDone={surveyDone} setSurveyDone={setSurveyDone} />
      )}
    </>
  );
}

function ProductCard({ product, selectedSizes, setSelectedSizes, addToCart, openProduct }) {
  return (
    <article className="product-card">
      {product.sale && <span className="badge">20% OFF</span>}
      <img src={img(product.image)} alt={product.name} onClick={openProduct} />
      <button className="product-name" onClick={openProduct}>{product.name}</button>
      <p className="product-meta">{product.gender} · {product.category} · {product.material}</p>
      <p className="price">
        {product.sale && <span className="old-price">${product.price.toFixed(2)}</span>}
        <span>${(product.sale ? product.salePrice : product.price).toFixed(2)}</span>
      </p>
      <SizeButtons product={product} selectedSizes={selectedSizes} setSelectedSizes={setSelectedSizes} />
      <button className="primary-btn full" onClick={() => addToCart(product)}>Add to Cart</button>
    </article>
  );
}

function SizeButtons({ product, selectedSizes, setSelectedSizes }) {
  return (
    <div className="sizes" aria-label={`Available sizes for ${product.name}`}>
      {allSizes.map((size) => {
        const available = product.sizes.includes(size);
        const selected = selectedSizes[product.id] === size;
        return (
          <button
            key={size}
            disabled={!available}
            className={`${selected ? "selected-size" : ""} ${!available ? "unavailable" : ""}`}
            onClick={() => setSelectedSizes((prev) => ({ ...prev, [product.id]: size }))}
          >
            {size}
          </button>
        );
      })}
    </div>
  );
}

function ProductDetails({ product, selectedSizes, setSelectedSizes, addToCart, back }) {
  return (
    <main className="details-page">
      <button className="secondary-btn" onClick={back}>← Back to Shop</button>
      <section className="details-card">
        <img src={img(product.image)} alt={product.name} />
        <div>
          {product.sale && <span className="badge inline">20% OFF</span>}
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p><strong>Gender:</strong> {product.gender}</p>
          <p><strong>Category:</strong> {product.category}</p>
          <p><strong>Color:</strong> {product.color}</p>
          <p><strong>Material:</strong> {product.material}</p>
          <p className="price large">
            {product.sale && <span className="old-price">${product.price.toFixed(2)}</span>}
            <span>${(product.sale ? product.salePrice : product.price).toFixed(2)}</span>
          </p>
          <h3>Select a size</h3>
          <SizeButtons product={product} selectedSizes={selectedSizes} setSelectedSizes={setSelectedSizes} />
          <button className="primary-btn" onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      </section>
    </main>
  );
}

function Checkout(props) {
  const steps = ["cart", "information", "payment", "confirmation"];

  return (
    <main className="checkout-page">
      <h1>Checkout</h1>
      <div className="progress">
        {steps.map((s, i) => (
          <div key={s} className={props.step === s ? "current-step" : steps.indexOf(props.step) > i ? "completed-step" : ""}>
            {steps.indexOf(props.step) > i ? "✓" : i + 1}. {s.charAt(0).toUpperCase() + s.slice(1)}
          </div>
        ))}
      </div>

      {props.step === "cart" && (
        <section className="checkout-card">
          <h2>Your Cart</h2>
          {props.cart.length === 0 ? (
            <div className="empty-state">Your cart is empty.</div>
          ) : props.cart.map((item, index) => (
            <div className="cart-item" key={`${item.id}-${item.size}`}>
              <img src={img(item.image)} alt={item.name} />
              <div>
                <h3>{item.name}</h3>
                <p>Size: {item.size}</p>
                <p>${item.finalPrice.toFixed(2)}</p>
              </div>
              <input type="number" min="1" value={item.quantity} onChange={(e) => props.updateQuantity(index, Number(e.target.value))} />
              <button className="danger-btn" onClick={() => props.removeItem(index)}>🗑 Remove</button>
            </div>
          ))}
          <OrderSummary subtotal={props.subtotal} tax={props.tax} total={props.total} />
          <div className="actions">
            <button className="secondary-btn" onClick={props.goShop}>Continue Shopping</button>
            <button className="primary-btn" disabled={props.cart.length === 0} onClick={() => props.setStep("information")}>Checkout</button>
          </div>
        </section>
      )}

      {props.step === "information" && (
        <section className="checkout-card">
          <h2>Shipping Information</h2>
          <p className="help-text">Enter your details so we can prepare your order.</p>
          <FormInput label="Full Name" name="name" value={props.info.name} errors={props.errors} onChange={(e) => props.setInfo({ ...props.info, name: e.target.value })} />
          <FormInput label="Email Address" name="email" value={props.info.email} errors={props.errors} onChange={(e) => props.setInfo({ ...props.info, email: e.target.value })} />
          <FormInput label="Street Address" name="address" value={props.info.address} errors={props.errors} onChange={(e) => props.setInfo({ ...props.info, address: e.target.value })} />
          <FormInput label="City" name="city" value={props.info.city} errors={props.errors} onChange={(e) => props.setInfo({ ...props.info, city: e.target.value })} />
          <FormInput label="Province" name="province" value={props.info.province} errors={props.errors} onChange={(e) => props.setInfo({ ...props.info, province: e.target.value })} />
          <FormInput label="Postal Code" name="postal" value={props.info.postal} errors={props.errors} onChange={(e) => props.setInfo({ ...props.info, postal: e.target.value })} />
          <div className="actions">
            <button className="secondary-btn" onClick={() => props.setStep("cart")}>← Back to Cart</button>
            <button className="primary-btn" onClick={() => props.validateInfo() && props.setStep("payment")}>Continue to Payment</button>
          </div>
        </section>
      )}

      {props.step === "payment" && (
        <section className="checkout-card">
          <h2>Payment</h2>
          <p className="help-text">Enter your payment details to complete your order.</p>
          <FormInput label="Cardholder Name" name="cardName" value={props.payment.cardName} errors={props.errors} onChange={(e) => props.setPayment({ ...props.payment, cardName: e.target.value })} />
          <FormInput label="Card Number" name="cardNumber" value={props.payment.cardNumber} errors={props.errors} onChange={(e) => props.setPayment({ ...props.payment, cardNumber: e.target.value })} />
          <FormInput label="Expiry Date (MM/YY)" name="expiry" value={props.payment.expiry} errors={props.errors} onChange={(e) => props.setPayment({ ...props.payment, expiry: e.target.value })} />
          <FormInput label="CVV" name="cvv" value={props.payment.cvv} errors={props.errors} onChange={(e) => props.setPayment({ ...props.payment, cvv: e.target.value })} />
          <div className="actions">
            <button className="secondary-btn" onClick={() => props.setStep("information")}>← Back to Information</button>
            <button className="primary-btn" onClick={props.completeOrder}>Place Order</button>
          </div>
        </section>
      )}

      {props.step === "confirmation" && (
        <section className="checkout-card success-card">
          <h2>✓ Your order has been placed successfully!</h2>
          <p>Thank you for shopping with The Clothing Company.</p>
          <p>Your confirmation number is <strong>TCC-2026-1048</strong>.</p>
          <div className="actions">
            <button className="secondary-btn" onClick={props.goShop}>Back to Shop</button>
            <button className="primary-btn" onClick={props.goSurvey}>Share Your Feedback</button>
          </div>
        </section>
      )}
    </main>
  );
}

function OrderSummary({ subtotal, tax, total }) {
  return (
    <div className="summary-box">
      <p><span>Subtotal</span><strong>${subtotal.toFixed(2)}</strong></p>
      <p><span>Estimated Tax</span><strong>${tax.toFixed(2)}</strong></p>
      <p className="total"><span>Total</span><strong>${total.toFixed(2)}</strong></p>
    </div>
  );
}

function FormInput({ label, name, value, onChange, errors }) {
  return (
    <label className="form-field">
      {label}
      <input value={value} onChange={onChange} />
      {errors[name] && <span className="error-text">{errors[name]}</span>}
    </label>
  );
}

function Survey({ survey, setSurvey, surveyDone, setSurveyDone }) {
  function submitSurvey(e) {
    e.preventDefault();
    setSurveyDone(true);
  }

  return (
    <main className="survey-page">
      <section className="checkout-card">
        <h1>How was your shopping experience?</h1>
        <p>Tell us what worked well and what we could improve.</p>

        {surveyDone ? (
          <div className="success-card">
            <h2>✓ Thank you! Your feedback was submitted successfully.</h2>
            <p>Your response helps us improve The Clothing Company.</p>
          </div>
        ) : (
          <form onSubmit={submitSurvey}>
            <label className="form-field">
              Rating
              <select required value={survey.rating} onChange={(e) => setSurvey({ ...survey, rating: e.target.value })}>
                <option value="">Choose a rating</option>
                <option>★★★★★ Excellent</option>
                <option>★★★★ Good</option>
                <option>★★★ Average</option>
                <option>★★ Poor</option>
                <option>★ Very poor</option>
              </select>
            </label>

            <label className="form-field">
              Was it easy to find what you were looking for?
              <select required value={survey.easy} onChange={(e) => setSurvey({ ...survey, easy: e.target.value })}>
                <option value="">Choose an answer</option>
                <option>Yes</option>
                <option>No</option>
              </select>
            </label>

            <label className="form-field">
              Tell us what we could improve
              <textarea required value={survey.comment} onChange={(e) => setSurvey({ ...survey, comment: e.target.value })} />
            </label>

            <button className="primary-btn">Share Feedback</button>
          </form>
        )}
      </section>
    </main>
  );
}

export default App;