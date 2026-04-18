const CART_STORAGE_KEY = "gadgets-site-cart";
const PRODUCT_DETAILS_PAGE = "single_product.html";
const SELECTED_PRODUCT_KEY = "gadgets-site-selected-product";
const BUY_NOW_STORAGE_KEY = "gadgets-site-buy-now";

function getCartItems() {
    try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
        console.error("Unable to read cart data", error);
        return [];
    }
}

function saveCartItems(items) {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

function slugify(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function parsePrice(priceText) {
    const amount = Number(priceText.replace(/[^0-9.]/g, ""));
    return Number.isNaN(amount) ? 0 : amount;
}

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function getItemDiscount(item) {
    const itemSubtotal = item.price * item.quantity;

    if (item.price <= 200) {
        return 0;
    }

    return itemSubtotal * 0.07;
}

function createProductId(title, image) {
    return `${slugify(title)}-${slugify(image)}`;
}

function updateCartCount() {
    if (window.location.pathname.toLowerCase().includes("buynow.html")) {
        const cartLinks = document.querySelectorAll(".navbar .cart a");

        cartLinks.forEach((link) => {
            const badge = link.querySelector(".cart-count");

            if (badge) {
                badge.remove();
            }
        });

        return;
    }

    const cartItems = getCartItems();
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    const cartLinks = document.querySelectorAll(".navbar .cart a");

    cartLinks.forEach((link) => {
        let badge = link.querySelector(".cart-count");

        if (!badge) {
            badge = document.createElement("span");
            badge.className = "cart-count";
            link.appendChild(badge);
        }

        badge.textContent = totalItems;
    });
}

function addToCart(product) {
    const cartItems = getCartItems();
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += product.quantity;
    } else {
        cartItems.push(product);
    }

    saveCartItems(cartItems);
    updateCartCount();
}

function buildCartProduct({ title, price, image, quantity = 1 }) {
    return {
        id: createProductId(title, image),
        title,
        price: Number(price),
        image,
        quantity: Math.max(1, Number(quantity) || 1)
    };
}

function getCardProduct(card) {
    const titleElement = card.querySelector(".title");
    const priceElement = card.querySelector(".description > .price");
    const imageElement = card.querySelector(".card1_img");

    if (!titleElement || !priceElement || !imageElement) {
        return null;
    }

    const title = titleElement.textContent.trim();
    const price = parsePrice(priceElement.textContent.trim());
    const image = imageElement.getAttribute("src");

    return {
        ...buildCartProduct({
            title,
            price,
            image,
            quantity: 1
        })
    };
}

function saveSelectedProduct(product) {
    sessionStorage.setItem(SELECTED_PRODUCT_KEY, JSON.stringify(product));
}

function getSelectedProduct() {
    try {
        const savedProduct = sessionStorage.getItem(SELECTED_PRODUCT_KEY);
        return savedProduct ? JSON.parse(savedProduct) : null;
    } catch (error) {
        console.error("Unable to read selected product", error);
        return null;
    }
}

function saveBuyNowProduct(product) {
    sessionStorage.setItem(BUY_NOW_STORAGE_KEY, JSON.stringify(product));
}

function getBuyNowProduct() {
    try {
        const savedProduct = sessionStorage.getItem(BUY_NOW_STORAGE_KEY);
        return savedProduct ? JSON.parse(savedProduct) : null;
    } catch (error) {
        console.error("Unable to read buy now product", error);
        return null;
    }
}

function setupProductCards() {
    const cards = document.querySelectorAll(".card1");

    cards.forEach((card) => {
        const addButtons = card.querySelectorAll(".add-cart-btn");
        const buyButtons = card.querySelectorAll(".buy");

        addButtons.forEach((button) => {
            button.addEventListener("click", (event) => {
                event.preventDefault();
                event.stopPropagation();

                const product = getCardProduct(card);

                if (!product) {
                    return;
                }

                addToCart(product);
            });
        });

        buyButtons.forEach((button) => {
            button.addEventListener("click", (event) => {
                event.preventDefault();
                event.stopPropagation();

                const product = getCardProduct(card);

                if (!product) {
                    return;
                }

                saveBuyNowProduct(product);
                window.location.href = "buynow.html";
            });
        });
    });
}

function setupProductCardNavigation() {
    const cards = document.querySelectorAll(".card1");

    cards.forEach((card) => {
        card.addEventListener("click", (event) => {
            const interactiveButton = event.target.closest(".add-cart-btn, .buy, button, a, input");

            if (interactiveButton) {
                return;
            }

            const product = getCardProduct(card);

            if (!product) {
                return;
            }

            saveSelectedProduct(product);
            event.preventDefault();
            window.location.href = PRODUCT_DETAILS_PAGE;
        });
    });
}

function escapeHtml(value) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function renderCartPage() {
    const cartSection = document.querySelector("section.cart");

    if (!cartSection) {
        return;
    }

    const cartItems = getCartItems();

    if (!cartItems.length) {
        cartSection.innerHTML = `
            <div class="cart_page_content">
                <h2>Your Cart</h2>
                <p class="empty_cart_message">Your cart is empty right now.</p>
            </div>
        `;
        return;
    }

    const cartItemsMarkup = cartItems.map((item) => {
        const itemTotal = item.price * item.quantity;
        const itemDiscount = getItemDiscount(item);
        const discountedTotal = itemTotal - itemDiscount;

        return `
            <article class="cart_item">
                <img src="${item.image}" alt="${escapeHtml(item.title)}" class="cart_item_image">
                <div class="cart_item_details">
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>Price: ${formatPrice(item.price)}</p>
                    <p>Quantity: ${item.quantity}</p>
                    <p>Subtotal: ${formatPrice(itemTotal)}</p>
                    <p>Discount: ${itemDiscount ? `7% (-${formatPrice(itemDiscount)})` : "No discount"}</p>
                    <p>Total After Discount: ${formatPrice(discountedTotal)}</p>
                </div>
                <div class="cart_item_actions">
                    <button class="buy_now_cart_item" data-id="${escapeHtml(item.id)}">Buy Now</button>
                    <button class="remove_cart_item" data-id="${escapeHtml(item.id)}">Remove</button>
                </div>
            </article>
        `;
    }).join("");

    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    const grandSubtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    const totalDiscount = cartItems.reduce((total, item) => total + getItemDiscount(item), 0);
    const grandTotal = grandSubtotal - totalDiscount;

    cartSection.innerHTML = `
        <div class="cart_page_content">
            <h2>Your Cart</h2>
            <div class="cart_items">${cartItemsMarkup}</div>
            <div class="cart_summary">
                <p>Total Items: ${totalItems}</p>
                <p>Subtotal: ${formatPrice(grandSubtotal)}</p>
                <p>Total Discount: -${formatPrice(totalDiscount)}</p>
                <p>Total Price: ${formatPrice(grandTotal)}</p>
            </div>
        </div>
    `;

    const removeButtons = cartSection.querySelectorAll(".remove_cart_item");
    const buyNowButtons = cartSection.querySelectorAll(".buy_now_cart_item");

    removeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const updatedCart = getCartItems().filter((item) => item.id !== button.dataset.id);
            saveCartItems(updatedCart);
            updateCartCount();
            renderCartPage();
        });
    });

    buyNowButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedItem = getCartItems().find((item) => item.id === button.dataset.id);

            if (!selectedItem) {
                return;
            }

            saveBuyNowProduct(selectedItem);
            window.location.href = "buynow.html";
        });
    });
}

function renderBuyNowPage() {
    const cartSection = document.querySelector("section.cart");

    if (!cartSection || !window.location.pathname.toLowerCase().includes("buynow.html")) {
        return;
    }

    const selectedItem = getBuyNowProduct();

    if (!selectedItem) {
        cartSection.innerHTML = `
            <div class="cart_page_content">
                <h2>Buy Now</h2>
                <p class="empty_cart_message">No product selected for checkout yet.</p>
            </div>
        `;
        return;
    }

    const itemSubtotal = selectedItem.price * selectedItem.quantity;
    const itemDiscount = getItemDiscount(selectedItem);
    const finalTotal = itemSubtotal - itemDiscount;

    cartSection.innerHTML = `
        <div class="cart_page_content">
            <h2>Buy Now</h2>
            <article class="cart_item">
                <img src="${selectedItem.image}" alt="${escapeHtml(selectedItem.title)}" class="cart_item_image">
                <div class="cart_item_details">
                    <h3>${escapeHtml(selectedItem.title)}</h3>
                    <p>Price: ${formatPrice(selectedItem.price)}</p>
                    <p>Quantity: ${selectedItem.quantity}</p>
                    <p>Subtotal: ${formatPrice(itemSubtotal)}</p>
                    <p>Discount: ${itemDiscount ? `7% (-${formatPrice(itemDiscount)})` : "No discount"}</p>
                    <p>Total After Discount: ${formatPrice(finalTotal)}</p>
                </div>
            </article>
            <div class="cart_summary">
                <p>Total Items: ${selectedItem.quantity}</p>
                <p>Subtotal: ${formatPrice(itemSubtotal)}</p>
                <p>Total Discount: -${formatPrice(itemDiscount)}</p>
                <p>Total Price: ${formatPrice(finalTotal)}</p>
            </div>
            <div class="buy_now_page_actions">
                <button class="place_order_button" type="button">Place Order</button>
                <p class="place_order_message" hidden>Order placed successfully.</p>
            </div>
        </div>
    `;

    const placeOrderButton = cartSection.querySelector(".place_order_button");
    const placeOrderMessage = cartSection.querySelector(".place_order_message");

    if (placeOrderButton && placeOrderMessage) {
        placeOrderButton.addEventListener("click", () => {
            placeOrderMessage.hidden = false;
        });
    }
}

updateCartCount();
setupProductCards();
setupProductCardNavigation();
renderCartPage();
renderBuyNowPage();
