// cart.js
document.addEventListener('DOMContentLoaded', function() {
    // Cart functionality
    const cartIcon = document.getElementById('cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.querySelector('.close-cart');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.querySelector('.cart-count');
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckout = document.querySelector('.close-checkout');
    const confirmOrderBtn = document.querySelector('.confirm-order-btn');
    
    let cart = [];
    
    // Add to cart functionality
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productCard = this.closest('.product-card');
            const name = productCard.dataset.name;
            const price = parseFloat(productCard.dataset.price);
            
            // Add to cart array
            cart.push({name, price});
            
            // Update cart UI
            updateCart();
            
            // Show confirmation
            alert(`${name} added to cart!`);
        });
    });
    
    // Open cart modal
    cartIcon.addEventListener('click', function() {
        updateCart();
        cartModal.style.display = 'flex';
    });
    
    // Close cart modal
    closeCart.addEventListener('click', function() {
        cartModal.style.display = 'none';
    });
    
    // Close when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
        }
        if (event.target === checkoutModal) {
            checkoutModal.style.display = 'none';
        }
    });
    
    // Proceed to checkout
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        cartModal.style.display = 'none';
        checkoutModal.style.display = 'flex';
    });
    
    // Close checkout modal
    closeCheckout.addEventListener('click', function() {
        checkoutModal.style.display = 'none';
    });
    
    // Confirm order
    confirmOrderBtn.addEventListener('click', function() {
        const paymentMethod = document.querySelector('input[name="payment"]:checked').value;
        let paymentDetails = '';
        
        if (paymentMethod === 'jazzcash') {
            paymentDetails = 'JazzCash: +923467942497';
        } else if (paymentMethod === 'easypaisa') {
            paymentDetails = 'EasyPaisa: +923467942497';
        } else {
            paymentDetails = 'Cash on Delivery';
        }
        
        // In a real application, you would send this data to a server
        // For now, we'll just show an alert
        alert(`Order placed successfully!\n\nPayment Method: ${paymentDetails}\n\nWe will contact you soon at ayeshajamilrao891@gmail.com or +923467942497 to confirm your order.`);
        
        // Clear cart
        cart = [];
        updateCart();
        checkoutModal.style.display = 'none';
    });
    
    // Update cart UI
    function updateCart() {
        // Clear cart items
        cartItems.innerHTML = '';
        
        // Add items to cart
        let total = 0;
        cart.forEach((item, index) => {
            const itemElement = document.createElement('div');
            itemElement.className = 'cart-item';
            itemElement.innerHTML = `
                <span>${item.name}</span>
                <span>₨ ${item.price}</span>
            `;
            cartItems.appendChild(itemElement);
            total += item.price;
        });
        
        // Update total and count
        cartTotal.textContent = `₨ ${total}`;
        cartCount.textContent = cart.length;
        
        // Show empty cart message if needed
        if (cart.length === 0) {
            cartItems.innerHTML = '<p style="text-align:center; padding:20px;">Your cart is empty</p>';
        }
    }
    
    // Form submission
    const orderForm = document.getElementById('order-form');
    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Order request sent! We will contact you soon to confirm your order.');
        orderForm.reset();
    });
});