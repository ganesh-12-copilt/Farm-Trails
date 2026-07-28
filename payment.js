document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('payment-form');
    const popup = document.getElementById('popup-overlay');
    const closeBtn = document.getElementById('close-popup');
    const loading = document.getElementById('loading');
    const orderItemsContainer = document.getElementById('order-items');
    const totalAmountElement = document.getElementById('total-amount');
    
    let cartItems = JSON.parse(localStorage.getItem('cartItems')) || [];
    let totalAmount = 0;
    
    function displayOrderItems() {
        orderItemsContainer.innerHTML = '';
        totalAmount = 0;
        
        if (cartItems.length === 0) {
            orderItemsContainer.innerHTML = '<p>No items in cart</p>';
            totalAmountElement.textContent = '₹0';
            return;
        }
        
        cartItems.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalAmount += itemTotal;
            
            const itemElement = document.createElement('div');
            itemElement.className = 'order-item';
            itemElement.innerHTML = `
                <div>${item.name} x${item.quantity}</div>
                <div>₹${itemTotal}</div>
            `;
            
            orderItemsContainer.appendChild(itemElement);
        });
        
        totalAmountElement.textContent = `₹${totalAmount}`;
    }
    
    displayOrderItems();
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            if (cartItems.length === 0) {
                alert('Your cart is empty. Please add items before proceeding to payment.');
                return;
            }
            
            loading.style.display = 'block';
            
            setTimeout(() => {
                loading.style.display = 'none';
                initiatePayment();
            }, 800);
        }
    });
    
    closeBtn.addEventListener('click', function() {
        popup.classList.remove('show');
        localStorage.removeItem('cartItems');
        window.location.href = 'index.html';
    });
    
    function validateForm() {
        let isValid = true;
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        
        document.querySelectorAll('.error').forEach(el => el.style.display = 'none');
        
        if (!name) {
            document.getElementById('name-error').style.display = 'block';
            isValid = false;
        }
        
        if (!validateEmail(email)) {
            document.getElementById('email-error').style.display = 'block';
            isValid = false;
        }
        
        if (!validatePhone(phone)) {
            document.getElementById('phone-error').style.display = 'block';
            isValid = false;
        }
        
        return isValid;
    }
    
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
    
    function validatePhone(phone) {
        const re = /^[0-9]{10}$/;
        return re.test(phone);
    }
    
    function initiatePayment() {
        const options = {
            key: 'rzp_test_1DP5mmOlF5G5ag',
            amount: totalAmount * 100,
            currency: 'INR',
            name: 'FarmTrails',
            description: 'Payment for farm products and tours',
            image: 'https://razorpay.com/assets/razorpay-logo.svg',
            handler: function(response) {
                showSuccessPopup(response.razorpay_payment_id);
            },
            prefill: {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                contact: document.getElementById('phone').value
            },
            notes: {
                order_type: 'FarmTrails Purchase',
                items: cartItems.map(item => `${item.name} x${item.quantity}`).join(', ')
            },
            theme: {
                color: '#528FF0'
            },
            modal: {
                ondismiss: function() {
                    console.log('Payment cancelled by user');
                }
            }
        };
        
        const rzp = new Razorpay(options);
        rzp.open();
        
        rzp.on('payment.failed', function(response) {
            alert(`Payment failed: ${response.error.description}`);
        });
    }
    
    function showSuccessPopup(paymentId) {
        document.getElementById('payment-id').textContent = `Payment ID: ${paymentId}`;
        document.getElementById('payment-details').textContent = `Your payment of ₹${totalAmount} has been processed successfully.`;
        popup.classList.add('show');
        localStorage.removeItem('cartItems');
    }
});
