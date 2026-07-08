// ===== 模拟资源数据库 =====
const resourceDB = {
    ebook: [
        { title: "《设计模式》精讲版", desc: "经典编程书籍，20万字高清PDF", icon: "📕", date: "2025-07-08", tags: ["技术", "编程"] },
        { title: "日本风景写真集合集", desc: "100+高清摄影集，4K分辨率", icon: "📷", date: "2025-07-07", tags: ["写真", "摄影"] },
        { title: "世界名著精选 50册", desc: "全本无删减，EPUB/MOBI格式", icon: "📚", date: "2025-07-06", tags: ["文学", "经典"] },
        { title: "编程入门系列教程", desc: "从零基础到进阶，含源码", icon: "💻", date: "2025-07-05", tags: ["技术", "教程"] },
    ],
    game: [
        { title: "经典模拟经营合集", desc: "20+款怀旧模拟经营游戏", icon: "🎮", date: "2025-07-08", tags: ["模拟", "怀旧"] },
        { title: "独立游戏精选集", desc: "Steam好评独立游戏TOP50", icon: "🕹️", date: "2025-07-07", tags: ["独立", "精选"] },
        { title: "RPG Maker 经典作品", desc: "玩家创作的经典RPG合集", icon: "⚔️", date: "2025-07-06", tags: ["RPG", "经典"] },
        { title: "策略战棋游戏合集", desc: "15款高质量策略战棋", icon: "♟️", date: "2025-07-05", tags: ["策略", "战棋"] },
    ],
    comic: [
        { title: "经典漫画修复版", desc: "高清扫描修复，正版授权", icon: "📖", date: "2025-07-08", tags: ["经典", "修复"] },
        { title: "日漫精选 TOP100", desc: "各年代经典日漫合集", icon: "🎌", date: "2025-07-07", tags: ["日漫", "精选"] },
        { title: "国漫崛起系列", desc: "国产优秀漫画作品合集", icon: "🐉", date: "2025-07-06", tags: ["国漫", "原创"] },
        { title: "漫画原画设定集", desc: "官方设定集、画集", icon: "🎨", date: "2025-07-05", tags: ["设定集", "画集"] },
    ],
    music: [
        { title: "无损音乐精选集", desc: "FLAC格式，Hi-Res音质", icon: "🎵", date: "2025-07-08", tags: ["无损", "精选"] },
        { title: "动漫OST合集", desc: "经典动画原声音乐", icon: "🎶", date: "2025-07-07", tags: ["OST", "动漫"] },
        { title: "古典音乐殿堂级", desc: "交响乐、钢琴曲全集", icon: "🎻", date: "2025-07-06", tags: ["古典", "交响"] },
        { title: "独立音乐人推荐", desc: "小众但优质的独立音乐", icon: "🎸", date: "2025-07-05", tags: ["独立", "小众"] },
    ],
    movie: [
        { title: "高分电影合集", desc: "IMDb/TMDB 8分以上精选", icon: "🎬", date: "2025-07-08", tags: ["电影", "高分"] },
        { title: "经典动漫精选", desc: "宫崎骏、新海诚等大师作品", icon: "🌸", date: "2025-07-07", tags: ["动漫", "经典"] },
        { title: "纪录片推荐清单", desc: "BBC/国家地理精选纪录片", icon: "🌍", date: "2025-07-06", tags: ["纪录片", "科普"] },
        { title: "剧集追更指南", desc: "热门剧集更新提醒+资源", icon: "📺", date: "2025-07-05", tags: ["剧集", "追更"] },
    ]
};

// ===== 搜索功能 =====
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResults = document.getElementById('searchResults');

function performSearch(keyword) {
    if (!keyword.trim()) return;
    
    const results = [];
    const kw = keyword.toLowerCase();
    
    for (const [category, items] of Object.entries(resourceDB)) {
        items.forEach(item => {
            if (item.title.toLowerCase().includes(kw) || 
                item.desc.toLowerCase().includes(kw) ||
                item.tags.some(t => t.includes(kw))) {
                results.push({ ...item, category });
            }
        });
    }
    
    // 如果没匹配到精确结果，返回所有包含关键词的
    if (results.length === 0) {
        for (const [category, items] of Object.entries(resourceDB)) {
            items.forEach(item => {
                if (item.title.includes(kw) || item.desc.includes(kw)) {
                    results.push({ ...item, category });
                }
            });
        }
    }
    
    // 兜底：显示所有资源（模拟搜索结果）
    if (results.length === 0) {
        for (const [category, items] of Object.entries(resourceDB)) {
            items.forEach(item => {
                results.push({ ...item, category });
            });
        }
    }
    
    displaySearchResults(results);
}

function displaySearchResults(results) {
    searchResults.innerHTML = '';
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-result-item"><div class="result-desc">没有找到相关资源，试试其他关键词？</div></div>';
        searchResults.style.display = 'block';
        return;
    }
    
    results.forEach(item => {
        const div = document.createElement('div');
        div.className = 'search-result-item';
        div.innerHTML = `
            <div class="result-category">${getCategoryLabel(item.category)}</div>
            <div class="result-title">${item.icon} ${item.title}</div>
            <div class="result-desc">${item.desc}</div>
        `;
        div.addEventListener('click', () => {
            // 点击后引导到联系方式
            alert('📱 获取完整资源请添加我们的微信/QQ群\n\n在下方找到联系方式，加入群组即可获取！');
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
        searchResults.appendChild(div);
    });
    
    searchResults.style.display = 'block';
}

function getCategoryLabel(cat) {
    const labels = { ebook: '电子书', game: '游戏', comic: '漫画', music: '音乐', movie: '影视' };
    return labels[cat] || cat;
}

searchBtn.addEventListener('click', () => performSearch(searchInput.value));
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch(searchInput.value);
});

// 热门标签点击
document.querySelectorAll('.hot-tag').forEach(tag => {
    tag.addEventListener('click', () => {
        searchInput.value = tag.dataset.keyword;
        performSearch(tag.dataset.keyword);
    });
});

// 点击其他地方关闭搜索结果
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-box') && !e.target.closest('.search-results')) {
        searchResults.style.display = 'none';
    }
});

// ===== Tab 切换 =====
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContent = document.getElementById('tabContent');

function renderResources(category) {
    const items = resourceDB[category] || [];
    tabContent.innerHTML = '<div class="resources-grid"></div>';
    const grid = tabContent.querySelector('.resources-grid');
    
    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'resource-card';
        card.innerHTML = `
            <div class="resource-thumb">${item.icon}</div>
            <div class="resource-info">
                <h4>${item.title}</h4>
                <p>${item.desc}</p>
                <div class="resource-meta">
                    <span class="free-badge">免费</span>
                    <span>${item.date}</span>
                </div>
            </div>
        `;
        card.addEventListener('click', () => {
            alert(`📌 ${item.title}\n\n${item.desc}\n\n👇 获取完整资源请扫码加入我们的群组`);
            document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
        });
        grid.appendChild(card);
    });
}

tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderResources(btn.dataset.tab);
    });
});

// 初始渲染
renderResources('ebook');

// ===== 分类卡片点击 =====
document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.dataset.category;
        // 滚动到免费资源并切换到对应tab
        document.getElementById('free-resources').scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => {
            const targetBtn = document.querySelector(`.tab-btn[data-tab="${category}"]`);
            if (targetBtn) targetBtn.click();
        }, 500);
    });
});

// ===== 移动端菜单 =====
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 点击导航链接后关闭菜单
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===== 平滑滚动 =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

console.log('🚀 资源搜搜搜 - 网站已加载完成');
console.log('💡 提示：你需要修改以下内容：');
console.log('   1. 联系方式区域的 QQ群号、邮箱、微信群二维码');
console.log('   2. 资源数据（resourceDB）替换为你真实的资源列表');
console.log('   3. 价格可以根据实际情况调整');
