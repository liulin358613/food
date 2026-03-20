// 菜单分类切换
const categoryBtns = document.querySelectorAll('.category-btn');
categoryBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        categoryBtns.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        const category = this.textContent;
        // 模拟切换菜品分类
        alert(`切换到${category}分类`);
    });
});

// 菜品数量控制
const plusBtns = document.querySelectorAll('.quantity-btn.plus');
const minusBtns = document.querySelectorAll('.quantity-btn.minus');
const quantities = document.querySelectorAll('.quantity');
const cartCount = document.querySelector('.cart-count');
const totalPrice = document.getElementById('totalPrice');

let cart = [];
let total = 0;
let count = 0;

// 计算总价和数量
function updateCart() {
    total = 0;
    count = 0;
    cart.forEach(item => {
        total += item.price * item.quantity;
        count += item.quantity;
    });
    totalPrice.textContent = total;
    cartCount.textContent = count;
}

// 增加数量
plusBtns.forEach((btn, index) => {
    btn.addEventListener('click', function() {
        const quantityElement = quantities[index];
        let quantity = parseInt(quantityElement.textContent);
        quantity++;
        quantityElement.textContent = quantity;
        
        const menuItem = this.closest('.menu-item');
        const name = menuItem.querySelector('h4').textContent;
        const priceText = menuItem.querySelector('.menu-item-price span').textContent;
        const price = parseFloat(priceText.replace('¥', ''));
        
        // 更新购物车
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
            existingItem.quantity = quantity;
        } else {
            cart.push({ name, price, quantity });
        }
        
        updateCart();
    });
});

// 减少数量
minusBtns.forEach((btn, index) => {
    btn.addEventListener('click', function() {
        const quantityElement = quantities[index];
        let quantity = parseInt(quantityElement.textContent);
        if (quantity > 0) {
            quantity--;
            quantityElement.textContent = quantity;
            
            const menuItem = this.closest('.menu-item');
            const name = menuItem.querySelector('h4').textContent;
            
            // 更新购物车
            const existingItem = cart.find(item => item.name === name);
            if (existingItem) {
                if (quantity === 0) {
                    cart = cart.filter(item => item.name !== name);
                } else {
                    existingItem.quantity = quantity;
                }
            }
            
            updateCart();
        }
    });
});

// 购物车图标点击
const cartIcon = document.querySelector('.cart-icon');
cartIcon.addEventListener('click', function() {
    window.location.href = 'cart.html';
});

// 去结算按钮点击
const checkoutBtn = document.querySelector('.checkout-btn');
checkoutBtn.addEventListener('click', function() {
    if (cart.length === 0) {
        alert('请先添加商品到购物车');
        return;
    }
    window.location.href = 'cart.html';
});
