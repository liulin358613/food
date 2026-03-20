// 登录/注册模态框
const loginModal = document.getElementById('loginModal');
const closeBtn = document.querySelector('.close');
const profileNav = document.querySelector('.nav-item:nth-child(4)');

// 打开登录模态框
profileNav.addEventListener('click', function(e) {
    e.preventDefault();
    loginModal.style.display = 'block';
});

// 关闭登录模态框
closeBtn.addEventListener('click', function() {
    loginModal.style.display = 'none';
});

// 点击模态框外部关闭
window.addEventListener('click', function(e) {
    if (e.target === loginModal) {
        loginModal.style.display = 'none';
    }
});

// 标签切换
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        // 移除所有标签的active类
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        
        // 添加当前标签的active类
        this.classList.add('active');
        const tabId = this.getAttribute('data-tab');
        document.getElementById(tabId).classList.add('active');
    });
});

// 发送验证码
const sendCodeBtn = document.getElementById('sendCode');
sendCodeBtn.addEventListener('click', function() {
    const phone = document.getElementById('regPhone').value;
    if (!phone) {
        alert('请输入手机号');
        return;
    }
    
    // 模拟发送验证码
    let countdown = 60;
    sendCodeBtn.disabled = true;
    sendCodeBtn.textContent = `${countdown}秒后重新发送`;
    
    const timer = setInterval(() => {
        countdown--;
        sendCodeBtn.textContent = `${countdown}秒后重新发送`;
        if (countdown <= 0) {
            clearInterval(timer);
            sendCodeBtn.disabled = false;
            sendCodeBtn.textContent = '发送验证码';
        }
    }, 1000);
    
    alert('验证码已发送');
});

// 登录按钮
const loginBtn = document.getElementById('loginBtn');
loginBtn.addEventListener('click', function() {
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('password').value;
    
    if (!phone || !password) {
        alert('请输入手机号和密码');
        return;
    }
    
    // 模拟登录
    alert('登录成功');
    loginModal.style.display = 'none';
});

// 注册按钮
const registerBtn = document.getElementById('registerBtn');
registerBtn.addEventListener('click', function() {
    const phone = document.getElementById('regPhone').value;
    const verifyCode = document.getElementById('verifyCode').value;
    const password = document.getElementById('regPassword').value;
    
    if (!phone || !verifyCode || !password) {
        alert('请填写完整信息');
        return;
    }
    
    // 模拟注册
    alert('注册成功');
    loginModal.style.display = 'none';
});

// 搜索功能
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.getElementById('searchInput');

searchBtn.addEventListener('click', function() {
    const keyword = searchInput.value.trim();
    if (keyword) {
        alert(`搜索: ${keyword}`);
        // 跳转到商家列表页面
        window.location.href = 'pages/merchant-list.html';
    }
});

// 分类导航点击
const categoryItems = document.querySelectorAll('.category-item');
categoryItems.forEach(item => {
    item.addEventListener('click', function() {
        const category = this.querySelector('span').textContent;
        alert(`选择分类: ${category}`);
        // 跳转到商家列表页面
        window.location.href = 'pages/merchant-list.html';
    });
});

// 商家卡片点击
const merchantCards = document.querySelectorAll('.merchant-card');
merchantCards.forEach(card => {
    card.addEventListener('click', function() {
        // 跳转到商家详情页面
        window.location.href = 'pages/merchant-detail.html';
    });
});

// 底部导航栏切换
const navItems = document.querySelectorAll('.nav-item');
navItems.forEach(item => {
    item.addEventListener('click', function() {
        // 移除所有导航项的active类
        navItems.forEach(i => i.classList.remove('active'));
        // 添加当前导航项的active类
        this.classList.add('active');
    });
});
