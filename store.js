const CART_KEY = "shopsphere_capstone_cart_v1";

class Store {
    constructor() {
        this.cart = this.loadCart();
        this.listeners = [];
    }

    loadCart() {
        try {
            const raw = window.localStorage.getItem(CART_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    }

    saveCart() {
        try {
            window.localStorage.setItem(CART_KEY, JSON.stringify(this.cart));
        } catch (err) {
            console.error("Storage error:", err);
        }
        this.notify();
    }

    subscribe(listener) {
        this.listeners.push(listener);
    }

    notify() {
        this.listeners.forEach((fn) => fn(this.cart));
    }

    addToCart(product) {
        const existing = this.cart.find((item) => item.id === product.id);
        if (existing) {
            existing.qty += 1;
        } else {
            this.cart.push({ id: product.id, name: product.name, price: product.price, qty: 1 });
        }
        this.saveCart();
    }

    updateQty(id, delta) {
        this.cart = this.cart
            .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
            .filter((item) => item.qty > 0);
        this.saveCart();
    }

    removeItem(id) {
        this.cart = this.cart.filter((item) => item.id !== id);
        this.saveCart();
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
    }

    getTotalCount() {
        return this.cart.reduce((sum, item) => sum + item.qty, 0);
    }

    getTotalPrice() {
        return this.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    }
}

export const store = new Store();
