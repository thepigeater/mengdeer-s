/* ========================================
   main.js — 所有交互与动效
   ======================================== */

// ---------- 静态噪点画布 ----------
(function initNoise() {
    const canvas = document.getElementById('noise-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h;

    function render() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
        const imageData = ctx.createImageData(w, h);
        const data = imageData.data;
        for (let i = 0; i < data.length; i += 4) {
            const v = Math.random() * 255;
            data[i] = data[i+1] = data[i+2] = v;
            data[i+3] = 255;
        }
        ctx.putImageData(imageData, 0, 0);
    }
    render();
    window.addEventListener('resize', render);
})();

// ---------- 滚动淡入 ----------
(function initFadeIn() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
})();

// ---------- 平滑滚动 ----------
(function initSmoothScroll() {
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
})();

// ---------- 控制台彩蛋 ----------
console.log(
    '%c◆ megmengdeer · 抽象大师 ◆',
    'font-size:20px; font-weight:bold; ' +
    'background:linear-gradient(135deg,#b380ff,#ff6bcf); ' +
    'padding:12px 24px; border-radius:8px; color:#fff;'
);
console.log('%c将复杂凝结为本质。', 'font-size:14px; color:#888;');
