const getStoreCart = () => {
    const storeProductData = localStorage.getItem('fashionProduct')
    if (storeProductData) {
        const dataStoreCart = JSON.parse(storeProductData);
        return dataStoreCart;
    } else {
        return [];
    }
}

const saveToLocalStorage = cart => {
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('fashionProduct', cartStringified)
}

const addToCart = (id) => {
    const dataStoreCart = getStoreCart();
    if (dataStoreCart.includes(id)) {
        alert("You have already Purchased")
    } else {
        dataStoreCart.push(id)
        const productData = JSON.stringify(dataStoreCart);
        localStorage.setItem('fashionProduct', productData);
        // Fire custom event so Header updates instantly
        window.dispatchEvent(new Event("cartUpdated"));
    }
}

const removeFromCart = (id) => {
    const cart = getStoreCart();
    const remaining = cart.filter((cartId) => parseInt(cartId) !== parseInt(id));
    saveToLocalStorage(remaining);
    // Fire custom event so Header updates instantly
    window.dispatchEvent(new Event("cartUpdated"));
};



export { addToCart, getStoreCart, removeFromCart };