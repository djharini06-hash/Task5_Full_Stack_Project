import { PRODUCTS } from "./data.js";
import { store } from "./store.js";
import {
    renderHomeView,
    renderProductsView,
    renderProductDetailView,
    renderCartView,
    renderArchitectureView
} from "./views.js";

const appRoot = document.getElementById("app-root");
const navCartCount = document.getElementById("nav-cart-count");
const toastEl = document.getElementById("toast");

let catalogFilterState = { query: "", category: "All" };
let toastTimer = null;

function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function updateCartBadge() {
    navCartCount.textContent = store.getTotalCount();
}

function updateActiveNav(path) {
    document.querySelectorAll(".nav-link[data-route]").forEach((link) => {
        const route = link.dataset.route;
        const isMatch = route === path || (route === "/products" && path.startsWith("/product/"));
        link.classList.toggle("active", isMatch);
    });
}

function router() {
    const rawHash = window.location.hash.replace(/^#/, "") || "/";
    updateActiveNav(rawHash);

    if (rawHash === "/") {
        appRoot.innerHTML = renderHomeView();
    } else if (rawHash === "/products") {
        appRoot.innerHTML = renderProductsView(catalogFilterState.query, catalogFilterState.category);
        bindCatalogControls();
    } else if (rawHash.startsWith("/product/")) {
        const id = rawHash.replace("/product/", "");
        appRoot.innerHTML = renderProductDetailView(id);
    } else if (rawHash === "/cart") {
        appRoot.innerHTML = renderCartView();
    } else if (rawHash === "/about") {
        appRoot.innerHTML = renderArchitectureView();
    } else {
        appRoot.innerHTML = renderHomeView();
    }
}

function bindCatalogControls() {
    const searchInput = document.getElementById("catalog-search");
    const categorySelect = document.getElementById("catalog-category");

    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            catalogFilterState.query = e.target.value;
            const pos = e.target.selectionStart;
            appRoot.innerHTML = renderProductsView(catalogFilterState.query, catalogFilterState.category);
            bindCatalogControls();
            const newInput = document.getElementById("catalog-search");
            newInput.focus();
            newInput.setSelectionRange(pos, pos);
        });
    }

    if (categorySelect) {
        categorySelect.addEventListener("change", (e) => {
            catalogFilterState.category = e.target.value;
            appRoot.innerHTML = renderProductsView(catalogFilterState.query, catalogFilterState.category);
            bindCatalogControls();
        });
    }
}

appRoot.addEventListener("click", (event) => {
    const addBtn = event.target.closest("[data-add-id]");
    if (addBtn) {
        const product = PRODUCTS.find((p) => p.id === addBtn.dataset.addId);
        if (product) {
            store.addToCart(product);
            showToast(`Added "${product.name}" to cart`);
        }
        return;
    }

    const qtyBtn = event.target.closest("[data-qty-id]");
    if (qtyBtn) {
        store.updateQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
        router();
        return;
    }

    const removeBtn = event.target.closest("[data-remove-id]");
    if (removeBtn) {
        store.removeItem(removeBtn.dataset.removeId);
        showToast("Item removed from cart");
        router();
        return;
    }

    if (event.target.id === "clear-cart-btn") {
        store.clearCart();
        showToast("Cart cleared");
        router();
        return;
    }

    if (event.target.id === "checkout-btn") {
        store.clearCart();
        showToast("Order placed successfully!");
        router();
    }
});

store.subscribe(updateCartBadge);
window.addEventListener("hashchange", router);
window.addEventListener("DOMContentLoaded", () => {
    updateCartBadge();
    router();
});
