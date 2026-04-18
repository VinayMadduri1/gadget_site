const SELECTED_PRODUCT_KEY = "gadgets-site-selected-product";
const CART_STORAGE_KEY = "gadgets-site-cart";
const BUY_NOW_STORAGE_KEY = "gadgets-site-buy-now";

const productContentMap = {
    "Apple AirPods Pro": {
        description: "Experience premium wireless audio with active noise cancellation, immersive sound, and a compact charging case built for everyday use.",
        specifications: [
            "Battery Life: Up to 5 hours",
            "Connectivity: Bluetooth 5.0",
            "Water Resistance: IPX4",
            "Feature: Active Noise Cancellation"
        ],
        warranty: [
            "Warranty: 1 year limited warranty",
            "Support: Apple device compatibility assistance included",
            "Care: Store in case when not in use"
        ],
        model: [
            "Series: AirPods Pro",
            "Category: Premium earbuds",
            "Finish: White",
            "Type: Wireless audio accessory"
        ]
    },
    "Apple Headphones": {
        description: "Designed for rich sound and long listening sessions, these Apple headphones combine comfort, clean design, and strong everyday performance.",
        specifications: [
            "Driver Type: High-fidelity audio drivers",
            "Connectivity: Wireless",
            "Cushioning: Soft over-ear cups",
            "Use Case: Music, calls, and media"
        ],
        warranty: [
            "Warranty: 1 year manufacturer warranty",
            "Coverage: Audio and build quality defects",
            "Support: Online and in-store assistance"
        ],
        model: [
            "Series: Apple Headphones",
            "Category: Over-ear headphones",
            "Style: Premium audio",
            "Brand: Apple"
        ]
    },
    "Apple Watch8": {
        description: "A smart wearable built for fitness, notifications, and daily convenience with a modern design and dependable battery life.",
        specifications: [
            "Display: Always-on smartwatch display",
            "Features: Fitness and notification tracking",
            "Connectivity: Bluetooth and wireless sync",
            "Usage: Daily activity companion"
        ],
        warranty: [
            "Warranty: 1 year manufacturer warranty",
            "Coverage: Hardware defects",
            "Support: Device setup and servicing available"
        ],
        model: [
            "Series: Watch8",
            "Category: Smartwatch",
            "Brand: Apple",
            "Use Case: Health and lifestyle"
        ]
    },
    "Apple Watch7": {
        description: "A balanced smartwatch for day-to-day fitness tracking, quick alerts, and a polished wearable experience.",
        specifications: [
            "Display: Bright smartwatch display",
            "Sensors: Activity and health support",
            "Connectivity: Bluetooth",
            "Design: Lightweight wearable build"
        ],
        warranty: [
            "Warranty: 1 year limited warranty",
            "Coverage: Manufacturing defects",
            "Support: Standard product assistance"
        ],
        model: [
            "Series: Watch7",
            "Category: Smartwatch",
            "Brand: Apple",
            "Target: Everyday use"
        ]
    },
    "Apple Earpods": {
        description: "Lightweight wired earphones built for simple everyday listening with a compact and familiar design.",
        specifications: [
            "Form Factor: In-ear earphones",
            "Connection: Wired audio",
            "Use Case: Calls and music",
            "Design: Lightweight portable build"
        ],
        warranty: [
            "Warranty: 1 year limited warranty",
            "Coverage: Manufacturing defects",
            "Support: Standard accessory support"
        ],
        model: [
            "Series: Earpods",
            "Category: Wired earphones",
            "Brand: Apple",
            "Color: White"
        ]
    },
    "Samsung Galaxy Buds": {
        description: "Wireless Samsung earbuds offering comfortable fit, punchy sound, and easy daily listening on the go.",
        specifications: [
            "Type: True wireless earbuds",
            "Connectivity: Bluetooth",
            "Fit: Compact in-ear design",
            "Usage: Calls, music, and travel"
        ],
        warranty: [
            "Warranty: 1 year limited warranty",
            "Coverage: Earbud and charging case defects",
            "Support: Samsung accessory support"
        ],
        model: [
            "Series: Galaxy Buds",
            "Category: Wireless earbuds",
            "Brand: Samsung",
            "Use Case: Daily audio"
        ]
    },
    "Samsung Galaxy Buds2": {
        description: "An updated earbuds model with a comfortable fit and balanced sound made for all-day wireless listening.",
        specifications: [
            "Type: True wireless earbuds",
            "Connectivity: Bluetooth",
            "Comfort: Lightweight fit",
            "Usage: Calls and media"
        ],
        warranty: [
            "Warranty: 1 year manufacturer warranty",
            "Coverage: Hardware issues under normal use",
            "Support: Samsung help channels available"
        ],
        model: [
            "Series: Galaxy Buds2",
            "Category: Wireless earbuds",
            "Brand: Samsung",
            "Generation: 2"
        ]
    },
    "Samsung Galaxy Buds3": {
        description: "A polished earbuds upgrade focused on convenient pairing, strong battery life, and crisp everyday audio.",
        specifications: [
            "Type: Wireless earbuds",
            "Connectivity: Bluetooth",
            "Battery: Long listening sessions",
            "Use Case: Work and entertainment"
        ],
        warranty: [
            "Warranty: 1 year manufacturer warranty",
            "Coverage: Product defects",
            "Support: Service center assistance available"
        ],
        model: [
            "Series: Galaxy Buds3",
            "Category: Wireless earbuds",
            "Brand: Samsung",
            "Generation: 3"
        ]
    },
    "Samsung Galaxy Buds4": {
        description: "Built for users who want strong everyday wireless performance with a modern design and dependable comfort.",
        specifications: [
            "Type: Wireless earbuds",
            "Connectivity: Bluetooth",
            "Design: Compact charging case",
            "Usage: Music and calls"
        ],
        warranty: [
            "Warranty: 1 year limited warranty",
            "Coverage: Standard manufacturer defects",
            "Support: Samsung product support"
        ],
        model: [
            "Series: Galaxy Buds4",
            "Category: Wireless earbuds",
            "Brand: Samsung",
            "Generation: 4"
        ]
    },
    "Samsung Galaxy Buds5": {
        description: "A premium Galaxy Buds option aimed at users who want upgraded comfort, sound, and day-to-day portability.",
        specifications: [
            "Type: Premium wireless earbuds",
            "Connectivity: Bluetooth",
            "Charging: Pocket-size case",
            "Usage: Everyday wireless audio"
        ],
        warranty: [
            "Warranty: 1 year manufacturer warranty",
            "Coverage: Defects in materials and workmanship",
            "Support: Samsung care support available"
        ],
        model: [
            "Series: Galaxy Buds5",
            "Category: Wireless earbuds",
            "Brand: Samsung",
            "Generation: 5"
        ]
    },
    "OnePlus Buds": {
        description: "Simple and affordable wireless earbuds built for casual listening, portability, and quick connection.",
        specifications: [
            "Type: Wireless earbuds",
            "Connectivity: Bluetooth",
            "Build: Lightweight charging case",
            "Use Case: Everyday listening"
        ],
        warranty: [
            "Warranty: 1 year limited warranty",
            "Coverage: Manufacturer defects",
            "Support: OnePlus support assistance"
        ],
        model: [
            "Series: OnePlus Buds",
            "Category: Wireless earbuds",
            "Brand: OnePlus",
            "Positioning: Everyday audio"
        ]
    },
    "OnePlus Buds 5": {
        description: "A stylish wireless earbuds option designed for daily comfort, convenient pairing, and good all-round audio.",
        specifications: [
            "Type: Wireless earbuds",
            "Connectivity: Bluetooth",
            "Comfort: Lightweight in-ear fit",
            "Usage: Calls and music"
        ],
        warranty: [
            "Warranty: 1 year standard warranty",
            "Coverage: Hardware defects",
            "Support: OnePlus customer support"
        ],
        model: [
            "Series: OnePlus Buds 5",
            "Category: Wireless earbuds",
            "Brand: OnePlus",
            "Generation: 5"
        ]
    },
    "OnePlus Buds 3": {
        description: "Compact and affordable wireless earbuds made for day-to-day streaming, calls, and portable use.",
        specifications: [
            "Type: Wireless earbuds",
            "Connectivity: Bluetooth",
            "Design: Compact charging case",
            "Usage: Budget-friendly wireless audio"
        ],
        warranty: [
            "Warranty: 1 year limited warranty",
            "Coverage: Standard manufacturing issues",
            "Support: OnePlus service support"
        ],
        model: [
            "Series: OnePlus Buds 3",
            "Category: Wireless earbuds",
            "Brand: OnePlus",
            "Generation: 3"
        ]
    },
    "Realme Neckband": {
        description: "A practical neckband-style audio accessory designed for lightweight daily wear and steady wireless listening.",
        specifications: [
            "Type: Wireless neckband",
            "Connectivity: Bluetooth",
            "Design: Flexible neckband fit",
            "Usage: Travel and workouts"
        ],
        warranty: [
            "Warranty: 1 year limited warranty",
            "Coverage: Manufacturing defects",
            "Support: Realme support service"
        ],
        model: [
            "Series: Neckband",
            "Category: Wireless neckband",
            "Brand: Realme",
            "Style: Wearable audio"
        ]
    },
    "Realme Neckband Air2": {
        description: "A lightweight neckband earphone option focused on portability, comfort, and casual day-to-day listening.",
        specifications: [
            "Type: Wireless neckband",
            "Connectivity: Bluetooth",
            "Fit: Flexible around-neck design",
            "Usage: Daily music and calls"
        ],
        warranty: [
            "Warranty: 1 year standard warranty",
            "Coverage: Product defects",
            "Support: Realme support channels"
        ],
        model: [
            "Series: Neckband Air2",
            "Category: Wireless neckband",
            "Brand: Realme",
            "Variant: Air2"
        ]
    },
    "Realme Buds": {
        description: "A compact audio option from Realme made for convenient everyday use and casual listening sessions.",
        specifications: [
            "Type: Earbuds",
            "Connectivity: Wireless audio",
            "Build: Portable charging case",
            "Usage: Music and calls"
        ],
        warranty: [
            "Warranty: 1 year limited warranty",
            "Coverage: Standard defects",
            "Support: Realme product support"
        ],
        model: [
            "Series: Realme Buds",
            "Category: Earbuds",
            "Brand: Realme",
            "Use Case: Everyday audio"
        ]
    },
    "Realme T415c": {
        description: "A compact Realme audio device designed for straightforward wireless listening and lightweight portability.",
        specifications: [
            "Type: Wireless earbuds",
            "Connectivity: Bluetooth",
            "Design: Compact fit",
            "Usage: Casual audio listening"
        ],
        warranty: [
            "Warranty: 1 year standard warranty",
            "Coverage: Manufacturer defects",
            "Support: Realme care support"
        ],
        model: [
            "Series: T415c",
            "Category: Wireless audio",
            "Brand: Realme",
            "Range: Budget-friendly"
        ]
    }
};

function getSelectedProduct() {
    try {
        const savedProduct = sessionStorage.getItem(SELECTED_PRODUCT_KEY);
        return savedProduct ? JSON.parse(savedProduct) : null;
    } catch (error) {
        console.error("Unable to read selected product", error);
        return null;
    }
}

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

function saveBuyNowProduct(product) {
    sessionStorage.setItem(BUY_NOW_STORAGE_KEY, JSON.stringify(product));
}

function slugify(value) {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function createProductId(title, image) {
    return `${slugify(title)}-${slugify(image)}`;
}

function updateCartCount() {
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

function addCurrentProductToCart() {
    const productInfo = document.querySelector(".product_info");
    const productTitle = productInfo?.dataset.productTitle || document.querySelector(".product_details h2")?.textContent.trim();
    const productPrice = Number(productInfo?.dataset.productPrice || 0);
    const productImage = productInfo?.dataset.productImage || document.querySelector(".product_img img")?.getAttribute("src");
    const quantity = Math.max(1, Number(document.querySelector(".quantity_input")?.value) || 1);

    if (!productTitle || !productImage || Number.isNaN(productPrice) || productPrice <= 0) {
        return;
    }

    const product = {
        id: createProductId(productTitle, productImage),
        title: productTitle,
        price: productPrice,
        image: productImage,
        quantity
    };

    const cartItems = getCartItems();
    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += product.quantity;
    } else {
        cartItems.push(product);
    }

    sessionStorage.setItem(SELECTED_PRODUCT_KEY, JSON.stringify(product));
    saveCartItems(cartItems);
    updateCartCount();
}

function getCurrentProduct() {
    const productInfo = document.querySelector(".product_info");
    const productTitle = productInfo?.dataset.productTitle || document.querySelector(".product_details h2")?.textContent.trim();
    const productPrice = Number(productInfo?.dataset.productPrice || 0);
    const productImage = productInfo?.dataset.productImage || document.querySelector(".product_img img")?.getAttribute("src");
    const quantity = Math.max(1, Number(document.querySelector(".quantity_input")?.value) || 1);

    if (!productTitle || !productImage || Number.isNaN(productPrice) || productPrice <= 0) {
        return null;
    }

    return {
        id: createProductId(productTitle, productImage),
        title: productTitle,
        price: productPrice,
        image: productImage,
        quantity
    };
}

function getProductContent(title) {
    const productContent = productContentMap[title];

    if (productContent) {
        return productContent;
    }

    return {
        description: `${title} is a featured gadget in our store, selected for customers who want reliable performance, strong value, and a modern design.`,
        specifications: [
            "Build: Durable everyday design",
            "Usage: Suitable for regular daily use",
            "Category: Consumer gadget",
            "Support: Easy setup and handling"
        ],
        warranty: [
            "Warranty: 1 year limited warranty",
            "Coverage: Manufacturer defects",
            "Support: Standard customer assistance"
        ],
        model: [
            `Series: ${title}`,
            "Category: Gadget",
            "Availability: In stock",
            "Store: Gadget Store"
        ]
    };
}

function renderSelectedProduct() {
    const selectedProduct = getSelectedProduct();
    const productImage = document.querySelector(".product_img img");
    const productTitle = document.querySelector(".product_details h2");
    const productPrice = document.querySelector(".product_details .price");
    const productDescription = document.querySelector(".product_description");
    const tabContents = document.querySelectorAll(".tab_content");
    const currentProduct = selectedProduct || {
        title: productTitle?.textContent.trim(),
        price: Number(productPrice?.textContent.replace(/[^0-9.]/g, "") || 0),
        image: productImage?.getAttribute("src") || ""
    };
    const content = getProductContent(currentProduct.title);

    if (!currentProduct.title) {
        return;
    }

    if (productImage) {
        productImage.src = currentProduct.image;
        productImage.alt = currentProduct.title;
    }

    if (productTitle) {
        productTitle.textContent = currentProduct.title;
    }

    if (productPrice) {
        productPrice.textContent = `$${Number(currentProduct.price).toFixed(2)}`;
    }

    if (productDescription) {
        productDescription.textContent = content.description;
    }

    if (tabContents[0]) {
        tabContents[0].innerHTML = content.specifications.map((item) => `<p>${item}</p>`).join("");
    }

    if (tabContents[1]) {
        tabContents[1].innerHTML = content.warranty.map((item) => `<p>${item}</p>`).join("");
    }

    if (tabContents[2]) {
        tabContents[2].innerHTML = content.model.map((item) => `<p>${item}</p>`).join("");
    }

    document.title = currentProduct.title;

    const productInfo = document.querySelector(".product_info");

    if (productInfo) {
        productInfo.dataset.productTitle = currentProduct.title;
        productInfo.dataset.productPrice = String(currentProduct.price);
        productInfo.dataset.productImage = currentProduct.image;
    }
}

function setupSingleProductCartButton() {
    const addToCartButton = document.querySelector(".add_to_cart");
    const buyNowButton = document.querySelector(".buy_now");

    if (addToCartButton) {
        addToCartButton.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();
            addCurrentProductToCart();
        });
    }

    if (buyNowButton) {
        buyNowButton.addEventListener("click", (event) => {
            event.preventDefault();
            event.stopPropagation();

            const product = getCurrentProduct();

            if (!product) {
                return;
            }

            saveBuyNowProduct(product);
            window.location.href = "buynow.html";
        });
    }
}

const tabs = document.querySelectorAll('.tab');
const tabContents = document.querySelectorAll('.tab_content');

renderSelectedProduct();
updateCartCount();
setupSingleProductCartButton();

tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
        tabs.forEach((tabItem) => tabItem.classList.remove('active'));
        tab.classList.add('active');
        tabContents.forEach((content) => content.classList.remove('active'));
        tabContents[index].classList.add('active');
    });
});
