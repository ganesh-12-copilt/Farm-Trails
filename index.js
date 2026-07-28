// Tour data
const tourData = {
    'organic-vegetable-farm': {
        title: 'Organic Vegetable Farm Tour',
        description: 'Join us for a guided tour of our organic farm and learn about sustainable farming practices. You will get to see various organic vegetables being grown and learn about the techniques we use to maintain soil health and biodiversity without the use of chemical pesticides and fertilizers.',
        image: 'https://images.unsplash.com/photo-1520052203542-d3095f1b6cf0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=200&q=80',
        price: 499,
        duration: '2 hours',
        includes: ['Guided tour', 'Organic vegetable tasting session', 'Q&A with the farmer'],
        location: 'Green Valley Organic Farm, 123 Farm Road'
    },
    'dairy-farm': {
        title: 'Dairy Farm Experience',
        description: 'Experience a day in the life of a dairy farmer with milking sessions and butter making. You will get to see the cows, learn about their care, and participate in milking. Afterward, you will learn how to make butter from fresh milk and get to take some home.',
        image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=200&q=80',
        price: 699,
        duration: '3 hours',
        includes: ['Milking demonstration', 'Butter making workshop', 'Fresh milk tasting', 'Farm breakfast'],
        location: 'Sunny Side Dairy Farm, 456 Country Road'
    },
    'vineyard': {
        title: 'Vineyard & Wine Tasting',
        description: 'Tour through beautiful vineyards and learn about wine production with tasting sessions. Our expert vintner will guide you through the vineyards, explain the winemaking process, and then you will get to taste a selection of our finest wines.',
        image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=200&q=80',
        price: 899,
        duration: '4 hours',
        includes: ['Vineyard tour', 'Winery tour', 'Wine tasting session', 'Cheese platter'],
        location: 'Hillside Vineyards, 789 Wine Valley'
    }
};

// Cart functionality
let cartItems = [];
const cartIcon = document.getElementById('cartIcon');
const cartModal = document.getElementById('cartModal');
const overlay = document.getElementById('overlay');
const closeCart = document.getElementById('closeCart');
const cartItemsContainer = document.getElementById('cartItems');
const emptyCart = document.getElementById('emptyCart');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const totalAmount = document.getElementById('totalAmount');
const checkoutBtn = document.getElementById('checkoutBtn');

// Open cart
cartIcon.addEventListener('click', () => {
    cartModal.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
});

// Close cart
closeCart.addEventListener('click', closeCartModal);
overlay.addEventListener('click', closeCartModal);

function closeCartModal() {
    cartModal.classList.remove('open');
    overlay.classList.remove('open');
    document.body.style.overflow = 'auto';
}

// Add to cart function
function addToCart(name, price, image) {
    const existingItemIndex = cartItems.findIndex(item => item.name === name);
    
    if (existingItemIndex !== -1) {
        cartItems[existingItemIndex].quantity += 1;
    } else {
        cartItems.push({
            name,
            price,
            image,
            quantity: 1
        });
    }
    
    updateCart();
    showNotification(`${name} added to cart!`);
    cartModal.classList.add('open');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
}

// Update cart UI
function updateCart() {
    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartItemsContainer.innerHTML = '';
    
    if (cartItems.length === 0) {
        emptyCart.style.display = 'block';
        cartTotal.style.display = 'none';
        checkoutBtn.style.display = 'none';
    } else {
        emptyCart.style.display = 'none';
        
        let total = 0;
        
        cartItems.forEach((item, index) => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;
            
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">₹${item.price}</div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="changeQuantity(${index}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="quantity-btn" onclick="changeQuantity(${index}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeItem(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            
            cartItemsContainer.appendChild(cartItemElement);
        });
        
        totalAmount.textContent = `₹${total}`;
        cartTotal.style.display = 'flex';
        checkoutBtn.style.display = 'block';
        localStorage.setItem('cartItems', JSON.stringify(cartItems));
    }
}

// Change item quantity
function changeQuantity(index, change) {
    cartItems[index].quantity += change;
    if (cartItems[index].quantity <= 0) {
        cartItems.splice(index, 1);
    }
    updateCart();
}

// Remove item from cart
function removeItem(index) {
    cartItems.splice(index, 1);
    updateCart();
}

// Checkout
checkoutBtn.addEventListener('click', () => {
    alert('Proceeding to checkout! This would redirect to a checkout page in a real application.');
    closeCartModal();
});

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.position = 'fixed';
    notification.style.bottom = '20px';
    notification.style.right = '20px';
    notification.style.backgroundColor = 'var(--primary)';
    notification.style.color = 'white';
    notification.style.padding = '10px 20px';
    notification.style.borderRadius = '4px';
    notification.style.zIndex = '1000';
    notification.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transition = 'opacity 0.5s';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 2000);
}

function viewTourDetails(tourId) {
    window.location.href = `tour-booking.html?tour=${tourId}`;
}

function bookTour(tourId) {
    window.location.href = `tour-booking.html?tour=${tourId}`;
}

// Initialize cart
cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
updateCart();
