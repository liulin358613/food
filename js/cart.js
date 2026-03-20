// 购物车功能
const plusBtns = document.querySelectorAll('.quantity-btn.plus');
const minusBtns = document.querySelectorAll('.quantity-btn.minus');
const quantities = document.querySelectorAll('.quantity');
const itemCheckboxes = document.querySelectorAll('.item-checkbox');
const selectAllCheckbox = document.getElementById('selectAll');
const clearCartBtn = document.getElementById('clearCart');
const checkoutTotal = document.getElementById('checkoutTotal');
const totalAmount = document.querySelector('.total-amount');

// 商品数量调整
plusBtns.forEach((btn, index) => {
    btn.addEventListener('click', function() {
        const quantityElement = quantities[index];
        let quantity = parseInt(quantityElement.textContent);
        quantity++;
        quantityElement.textContent = quantity;
        updateTotal();
    });
});

minusBtns.forEach((btn, index) => {
    btn.addEventListener('click', function() {
        const quantityElement = quantities[index];
        let quantity = parseInt(quantityElement.textContent);
        if (quantity > 1) {
            quantity--;
            quantityElement.textContent = quantity;
            updateTotal();
        }
    });
});

// 全选/取消全选
selectAllCheckbox.addEventListener('change', function() {
    const isChecked = this.checked;
    itemCheckboxes.forEach(checkbox => {
        checkbox.checked = isChecked;
    });
    updateTotal();
});

// 单个商品选择
itemCheckboxes.forEach(checkbox => {
    checkbox.addEventListener('change', function() {
        const allChecked = Array.from(itemCheckboxes).every(cb => cb.checked);
        selectAllCheckbox.checked = allChecked;
        updateTotal();
    });
});

// 清空购物车
clearCartBtn.addEventListener('click', function() {
    if (confirm('确定要清空购物车吗？')) {
        const cartItems = document.querySelectorAll('.cart-item');
        cartItems.forEach(item => {
            item.remove();
        });
        updateTotal();
    }
});

// 计算总价
function updateTotal() {
    let subtotal = 0;
    const cartItems = document.querySelectorAll('.cart-item');
    
    cartItems.forEach(item => {
        const checkbox = item.querySelector('.item-checkbox');
        if (checkbox.checked) {
            const priceText = item.querySelector('.cart-item-price').textContent;
            const price = parseFloat(priceText.replace('¥', ''));
            const quantity = parseInt(item.querySelector('.quantity').textContent);
            subtotal += price * quantity;
        }
    });
    
    const deliveryFee = 15; // 配送费
    const packagingFee = 2; // 打包费
    const total = subtotal + deliveryFee + packagingFee;
    
    // 更新价格显示
    document.querySelector('.cart-total .total-row:nth-child(1) span:last-child').textContent = `¥${subtotal}`;
    totalAmount.textContent = `¥${total}`;
    checkoutTotal.textContent = total;
}

// 提交订单
const checkoutBtn = document.querySelector('.checkout-btn');
checkoutBtn.addEventListener('click', function() {
    const checkedItems = Array.from(itemCheckboxes).filter(cb => cb.checked);
    if (checkedItems.length === 0) {
        alert('请选择要结算的商品');
        return;
    }
    window.location.href = 'order-confirm.html';
});
