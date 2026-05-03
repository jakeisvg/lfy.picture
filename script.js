// ========== 全屏流星雨 + 闪烁星光 双特效 ==========
const canvas = document.getElementById('starCanvas');
const ctx = canvas.getContext('2d');
let stars = []; // 普通闪烁星星
let meteors = []; // 斜向下流星

// 适配屏幕
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// 普通闪烁星星类
class Star {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.radius = Math.random() * 1.2 + 0.1;
        this.alpha = Math.random();
        this.fadeSpeed = Math.random() * 0.008;
    }
    update() {
        this.alpha += this.fadeSpeed;
        if (this.alpha > 1 || this.alpha < 0) this.fadeSpeed = -this.fadeSpeed;
    }
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.alpha})`;
        ctx.fill();
    }
}

// 斜向下流星类（核心：45°斜向下移动）
class Meteor {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height * 0.5; // 从屏幕上半部分生成
        this.length = Math.random() * 80 + 40; // 流星拖尾长度
        this.speed = Math.random() * 8 + 4; // 下落速度
        this.angle = Math.PI / 4; // 固定45°斜向下
        this.alpha = 1;
    }
    update() {
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        this.alpha -= 0.015;
        // 超出屏幕重置
        if (this.x > canvas.width || this.y > canvas.height) {
            this.reset();
        }
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height * 0.5;
        this.alpha = 1;
    }
    draw() {
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(
            this.x - Math.cos(this.angle) * this.length,
            this.y - Math.sin(this.angle) * this.length
        );
        const gradient = ctx.createLinearGradient(
            this.x, this.y,
            this.x - Math.cos(this.angle) * this.length,
            this.y - Math.sin(this.angle) * this.length
        );
        gradient.addColorStop(0, `rgba(255,255,255,${this.alpha})`);
        gradient.addColorStop(1, `rgba(150,200,255,0)`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.stroke();
    }
}

// 初始化粒子
function initParticles() {
    stars = [];
    meteors = [];
    // 铺满全屏闪烁星星（300颗，空白区域全铺满）
    for (let i = 0; i < 300; i++) stars.push(new Star());
    // 生成流星雨（20颗同时滑落）
    for (let i = 0; i < 20; i++) meteors.push(new Meteor());
}

// 动画循环
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // 绘制闪烁星星
    stars.forEach(star => {
        star.update();
        star.draw();
    });
    // 绘制斜向下流星雨
    meteors.forEach(meteor => {
        meteor.update();
        meteor.draw();
    });
    requestAnimationFrame(animate);
}
initParticles();
animate();

// ========== 图片交互逻辑（保留原有全部功能） ==========
const cards = document.querySelectorAll('.image-card');
const modal = document.querySelector('.preview-modal');
const previewImg = document.querySelector('.preview-img');
const closeBtn = document.querySelector('.close-modal');

cards.forEach(card => {
    card.addEventListener('click', () => {
        const imgSrc = card.querySelector('.gallery-img').src;
        previewImg.src = imgSrc;
        modal.style.display = 'flex';
    });
});

closeBtn.addEventListener('click', () => modal.style.display = 'none');
modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.style.display = 'none';
});

// 滚动入场动画
window.addEventListener('scroll', () => {
    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;
        if (top < window.innerHeight * 0.85) {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }
    });
});

window.onload = () => {
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(40px)';
        card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    setTimeout(() => window.dispatchEvent(new Event('scroll')), 100);
};