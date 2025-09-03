// KontextLora.pics - Main JavaScript
document.addEventListener('DOMContentLoaded', function() {
    
    // 初始化所有功能
    initNavigation();
    initScrollEffects();
    initLazyLoading();
    initAnimations();
    initIframeHandling();
    
    // 导航功能
    function initNavigation() {
        const navLinks = document.querySelectorAll('.nav-link');
        const currentPath = window.location.pathname;
        
        // 高亮当前页面导航
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPath || 
                (currentPath === '/' && link.getAttribute('href') === '#home')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        
        // 平滑滚动
        navLinks.forEach(link => {
            if (link.getAttribute('href').startsWith('#')) {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const targetId = this.getAttribute('href').substring(1);
                    const targetElement = document.getElementById(targetId);
                    
                    if (targetElement) {
                        const headerHeight = document.querySelector('.header').offsetHeight;
                        const targetPosition = targetElement.offsetTop - headerHeight - 20;
                        
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                });
            }
        });
    }
    
    // 滚动效果
    function initScrollEffects() {
        const header = document.querySelector('.header');
        let lastScrollTop = 0;
        
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // 头部透明度效果
            if (scrollTop > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            // 向上滚动时显示头部，向下滚动时隐藏
            if (scrollTop > lastScrollTop && scrollTop > 100) {
                header.style.transform = 'translateY(-100%)';
            } else {
                header.style.transform = 'translateY(0)';
            }
            
            lastScrollTop = scrollTop;
        });
        
        // 回到顶部按钮
        createBackToTopButton();
    }
    
    // 创建回到顶部按钮
    function createBackToTopButton() {
        const backToTopBtn = document.createElement('button');
        backToTopBtn.innerHTML = '↑';
        backToTopBtn.className = 'back-to-top';
        backToTopBtn.setAttribute('aria-label', '回到顶部');
        
        // 添加样式
        backToTopBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            background: var(--primary);
            color: white;
            border: none;
            font-size: 18px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
            box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
        `;
        
        document.body.appendChild(backToTopBtn);
        
        // 显示/隐藏按钮
        window.addEventListener('scroll', function() {
            if (window.pageYOffset > 300) {
                backToTopBtn.style.opacity = '1';
                backToTopBtn.style.visibility = 'visible';
            } else {
                backToTopBtn.style.opacity = '0';
                backToTopBtn.style.visibility = 'hidden';
            }
        });
        
        // 点击回到顶部
        backToTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
    
    // 懒加载
    function initLazyLoading() {
        const lazyImages = document.querySelectorAll('img[data-src]');
        const lazyIframes = document.querySelectorAll('iframe[data-src]');
        
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    observer.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => imageObserver.observe(img));
        lazyIframes.forEach(iframe => imageObserver.observe(iframe));
    }
    
    // 动画效果
    function initAnimations() {
        const animatedElements = document.querySelectorAll('.fade-in, .slide-in-right');
        
        const animationObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0) translateX(0)';
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });
        
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            if (el.classList.contains('slide-in-right')) {
                el.style.transform = 'translateX(30px)';
            } else {
                el.style.transform = 'translateY(20px)';
            }
            el.style.transition = 'all 0.6s ease-out';
            animationObserver.observe(el);
        });
    }
    
    // iframe处理
    function initIframeHandling() {
        const gameIframe = document.querySelector('.game-iframe');
        const gameContainer = document.querySelector('.game-container');
        
        if (gameIframe) {
            // 添加加载状态
            const loadingIndicator = document.createElement('div');
            loadingIndicator.className = 'iframe-loading';
            loadingIndicator.innerHTML = `
                <div class="loading-spinner"></div>
                <p>正在加载AI工具...</p>
            `;
            
            loadingIndicator.style.cssText = `
                position: absolute;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                text-align: center;
                color: var(--text-light);
            `;
            
            const spinnerStyle = document.createElement('style');
            spinnerStyle.textContent = `
                .loading-spinner {
                    width: 40px;
                    height: 40px;
                    border: 3px solid var(--border);
                    border-top: 3px solid var(--primary);
                    border-radius: 50%;
                    animation: spin 1s linear infinite;
                    margin: 0 auto 10px;
                }
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
                .iframe-loading p {
                    margin: 0;
                    font-size: 14px;
                }
            `;
            document.head.appendChild(spinnerStyle);
            
            if (gameContainer) {
                gameContainer.style.position = 'relative';
                gameContainer.appendChild(loadingIndicator);
            }
            
            // iframe加载完成后移除加载指示器
            gameIframe.addEventListener('load', function() {
                if (loadingIndicator && loadingIndicator.parentNode) {
                    loadingIndicator.remove();
                }
                this.style.opacity = '1';
            });
            
            // iframe错误处理
            gameIframe.addEventListener('error', function() {
                if (loadingIndicator && loadingIndicator.parentNode) {
                    loadingIndicator.innerHTML = `
                        <div style="color: var(--error);">⚠️</div>
                        <p>加载失败，请刷新页面重试</p>
                        <button onclick="location.reload()" class="btn btn-primary" style="margin-top: 10px;">
                            重新加载
                        </button>
                    `;
                }
            });
            
            // 初始状态
            gameIframe.style.opacity = '0';
            gameIframe.style.transition = 'opacity 0.3s ease';
        }
    }
    
    // 表格增强
    function initTableEnhancements() {
        const tables = document.querySelectorAll('table');
        tables.forEach(table => {
            // 添加响应式包装器
            const wrapper = document.createElement('div');
            wrapper.className = 'table-wrapper';
            wrapper.style.cssText = `
                overflow-x: auto;
                margin: 20px 0;
                border-radius: var(--radius-md);
                box-shadow: 0 2px 8px var(--shadow);
            `;
            
            table.parentNode.insertBefore(wrapper, table);
            wrapper.appendChild(table);
            
            // 添加表格样式
            table.style.cssText = `
                width: 100%;
                border-collapse: collapse;
                background: var(--surface);
                font-size: 14px;
            `;
            
            // 样式化表头
            const thead = table.querySelector('thead');
            if (thead) {
                thead.style.background = 'var(--primary)';
                thead.style.color = 'white';
            }
            
            // 样式化单元格
            const cells = table.querySelectorAll('td, th');
            cells.forEach(cell => {
                cell.style.cssText = `
                    padding: 12px 16px;
                    text-align: left;
                    border-bottom: 1px solid var(--border);
                `;
                
                if (cell.classList.contains('highlight')) {
                    cell.style.background = 'rgba(124, 58, 237, 0.1)';
                    cell.style.fontWeight = '600';
                    cell.style.color = 'var(--primary)';
                }
            });
        });
    }
    
    // 初始化表格增强
    initTableEnhancements();
    
    // 统计数字动画
    function initCounterAnimation() {
        const counters = document.querySelectorAll('.stat-number');
        
        const counterObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counter = entry.target;
                    const target = counter.textContent;
                    const isMonetary = target.includes('$');
                    const isMultiplier = target.includes('x');
                    const isPercentage = target.includes('%');
                    
                    let numericValue;
                    if (isMonetary) {
                        numericValue = parseFloat(target.replace(/[$B]/g, ''));
                    } else if (isMultiplier) {
                        numericValue = parseInt(target.replace('x', ''));
                    } else if (isPercentage) {
                        numericValue = parseInt(target.replace('%', ''));
                    } else {
                        numericValue = parseInt(target);
                    }
                    
                    if (!isNaN(numericValue)) {
                        animateCounter(counter, numericValue, target, isMonetary, isMultiplier, isPercentage);
                    }
                    
                    counterObserver.unobserve(counter);
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => counterObserver.observe(counter));
    }
    
    function animateCounter(element, target, originalText, isMonetary, isMultiplier, isPercentage) {
        const duration = 2000;
        const start = 0;
        const increment = target / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = originalText;
                clearInterval(timer);
            } else {
                let displayValue;
                if (isMonetary) {
                    displayValue = `$${current.toFixed(1)}B`;
                } else if (isMultiplier) {
                    displayValue = `${Math.floor(current)}x`;
                } else if (isPercentage) {
                    displayValue = `${Math.floor(current)}%`;
                } else {
                    displayValue = Math.floor(current).toString();
                }
                element.textContent = displayValue;
            }
        }, 16);
    }
    
    // 初始化计数器动画
    initCounterAnimation();
    
    // 特色标签样式
    function initFeatureTags() {
        const style = document.createElement('style');
        style.textContent = `
            .feature-tag {
                display: inline-block;
                background: rgba(124, 58, 237, 0.1);
                color: var(--primary);
                padding: 4px 12px;
                border-radius: 20px;
                font-size: 12px;
                font-weight: 500;
                margin: 2px 4px;
                border: 1px solid rgba(124, 58, 237, 0.2);
            }
            
            .application-item {
                background: var(--surface);
                padding: 24px;
                border-radius: var(--radius-lg);
                box-shadow: 0 2px 8px var(--shadow);
                margin-bottom: 16px;
            }
            
            .application-item h3 {
                color: var(--primary);
                margin-bottom: 12px;
                font-size: 18px;
            }
            
            .application-item ul {
                list-style: none;
                padding: 0;
            }
            
            .application-item li {
                padding: 4px 0;
                color: var(--text-light);
                position: relative;
                padding-left: 20px;
            }
            
            .application-item li:before {
                content: "✓";
                color: var(--success);
                font-weight: bold;
                position: absolute;
                left: 0;
            }
            
            .testimonial {
                background: var(--surface);
                padding: 24px;
                border-radius: var(--radius-lg);
                box-shadow: 0 2px 8px var(--shadow);
                margin-bottom: 16px;
                border-left: 4px solid var(--primary);
            }
            
            .testimonial-content {
                font-style: italic;
                color: var(--text-light);
                margin-bottom: 16px;
                line-height: 1.6;
            }
            
            .testimonial-author {
                color: var(--text);
                font-size: 14px;
            }
            
            .stat-item {
                text-align: center;
                padding: 24px 16px;
                background: var(--surface);
                border-radius: var(--radius-lg);
                box-shadow: 0 2px 8px var(--shadow);
            }
            
            .stat-number {
                font-size: 2.5rem;
                font-weight: 800;
                color: var(--primary);
                margin-bottom: 8px;
                display: block;
            }
            
            .stat-label {
                font-weight: 600;
                color: var(--text);
                margin-bottom: 4px;
            }
            
            .stat-desc {
                font-size: 12px;
                color: var(--text-light);
            }
            
            .market-info {
                background: var(--surface);
                padding: 24px;
                border-radius: var(--radius-lg);
                margin-top: 32px;
                border-left: 4px solid var(--primary);
            }
            
            .market-info p {
                color: var(--text-light);
                line-height: 1.7;
                margin: 0;
            }
            
            .cta-buttons {
                display: flex;
                gap: 16px;
                justify-content: center;
                margin-top: 24px;
                flex-wrap: wrap;
            }
            
            .hero-actions {
                display: flex;
                gap: 16px;
                justify-content: center;
                margin-top: 32px;
                flex-wrap: wrap;
            }
            
            .social-links {
                display: flex;
                gap: 12px;
                margin-top: 16px;
            }
            
            .social-links a {
                display: inline-block;
                width: 36px;
                height: 36px;
                background: rgba(124, 58, 237, 0.1);
                border-radius: 50%;
                text-align: center;
                line-height: 36px;
                text-decoration: none;
                transition: all 0.3s ease;
            }
            
            .social-links a:hover {
                background: var(--primary);
                transform: translateY(-2px);
            }
            
            .legal-links {
                display: flex;
                gap: 24px;
                justify-content: center;
                margin-top: 16px;
                flex-wrap: wrap;
            }
            
            .legal-links a {
                color: var(--text-muted);
                text-decoration: none;
                font-size: 14px;
                transition: color 0.2s ease;
            }
            
            .legal-links a:hover {
                color: var(--primary-light);
            }
            
            .comparison-table {
                background: var(--surface);
                border-radius: var(--radius-lg);
                overflow: hidden;
                box-shadow: 0 4px 12px var(--shadow);
                margin: 32px auto;
                max-width: 800px;
            }
            
            .comparison-table table {
                width: 100%;
                border-collapse: collapse;
            }
            
            .comparison-table th {
                background: var(--text);
                color: white;
                padding: 16px;
                text-align: center;
                font-weight: 600;
            }
            
            .comparison-table th.highlight {
                background: var(--primary);
            }
            
            .comparison-table td {
                padding: 12px 16px;
                text-align: center;
                border-bottom: 1px solid var(--border);
            }
            
            .comparison-table td.highlight {
                background: rgba(124, 58, 237, 0.05);
                font-weight: 600;
                color: var(--primary);
            }
            
            .comparison-table tr:hover {
                background: var(--surface-alt);
            }
            
            @media (max-width: 768px) {
                .cta-buttons, .hero-actions {
                    flex-direction: column;
                    align-items: center;
                }
                
                .btn {
                    width: 200px;
                }
                
                .stat-number {
                    font-size: 2rem;
                }
                
                .legal-links {
                    flex-direction: column;
                    gap: 12px;
                    text-align: center;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    // 初始化特色标签样式
    initFeatureTags();
    
    // 性能优化
    function initPerformanceOptimizations() {
        // 预加载关键资源
        const criticalLinks = [
            'pages/tools.html',
            'pages/tutorials.html',
            'assets/img/og-image.jpg'
        ];
        
        criticalLinks.forEach(link => {
            const linkElement = document.createElement('link');
            linkElement.rel = 'prefetch';
            linkElement.href = link;
            document.head.appendChild(linkElement);
        });
        
        // 图片优化
        const images = document.querySelectorAll('img');
        images.forEach(img => {
            if (!img.hasAttribute('loading')) {
                img.loading = 'lazy';
            }
        });
    }
    
    // 初始化性能优化
    initPerformanceOptimizations();
    
    // 错误处理
    window.addEventListener('error', function(e) {
        console.error('页面错误:', e.error);
        
        // 可以在这里添加错误上报逻辑
        // sendErrorReport(e.error);
    });
    
    // 页面可见性API - 暂停不必要的动画
    document.addEventListener('visibilitychange', function() {
        const isVisible = !document.hidden;
        const animations = document.querySelectorAll('.loading-spinner');
        
        animations.forEach(animation => {
            animation.style.animationPlayState = isVisible ? 'running' : 'paused';
        });
    });
    
    console.log('KontextLora.pics initialized successfully! 🎨');
});

// 全局工具函数
window.KontextLora = {
    scrollToElement: function(elementId) {
        const element = document.getElementById(elementId);
        if (element) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = element.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    },
    
    showNotification: function(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            background: var(--primary);
            color: white;
            border-radius: var(--radius-md);
            box-shadow: 0 4px 12px rgba(124, 58, 237, 0.3);
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
        `;
        
        document.body.appendChild(notification);
        
        // 显示动画
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // 自动隐藏
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    },
    
    // 工具函数：检测是否为移动设备
    isMobile: function() {
        return window.innerWidth <= 768;
    },
    
    // 工具函数：节流
    throttle: function(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
};