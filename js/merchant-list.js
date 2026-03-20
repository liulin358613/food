// 筛选和排序功能
const filterItems = document.querySelectorAll('.filter-item');

filterItems.forEach(item => {
    item.addEventListener('click', function() {
        const filterType = this.id;
        
        // 模拟筛选操作
        switch(filterType) {
            case 'filterDistance':
                alert('按距离筛选');
                break;
            case 'filterRating':
                alert('按评分筛选');
                break;
            case 'filterSales':
                alert('按销量筛选');
                break;
            case 'filterPrice':
                alert('按价格筛选');
                break;
            case 'filterSort':
                alert('排序选项');
                break;
        }
    });
});

// 搜索功能
const searchBtn = document.querySelector('.search-btn');
const searchInput = document.getElementById('searchInput');

searchBtn.addEventListener('click', function() {
    const keyword = searchInput.value.trim();
    if (keyword) {
        alert(`搜索: ${keyword}`);
        // 模拟搜索结果
    }
});

// 商家卡片点击
const merchantCards = document.querySelectorAll('.merchant-card');
merchantCards.forEach(card => {
    card.addEventListener('click', function() {
        // 跳转到商家详情页面
        window.location.href = 'merchant-detail.html';
    });
});
