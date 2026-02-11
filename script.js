// DOM 元素获取
const bgm = document.getElementById('bgm');
const musicToggle = document.getElementById('music-toggle');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const sendMessage = document.getElementById('send-message');
const message = document.getElementById('message');
const successModal = document.getElementById('success-modal');
const closeModal = document.getElementById('close-modal');
const navLinks = document.querySelectorAll('nav a');

// 音乐控制功能
let isMusicPlaying = false;

musicToggle.addEventListener('click', () => {
    if (isMusicPlaying) {
        bgm.pause();
        musicToggle.innerHTML = '<i class="fa fa-music text-love-pink"></i>';
    } else {
        bgm.play().catch(error => {
            console.log('音乐播放需要用户交互:', error);
        });
        musicToggle.innerHTML = '<i class="fa fa-pause text-love-pink"></i>';
    }
    isMusicPlaying = !isMusicPlaying;
});

// 表白按钮功能
yesBtn.addEventListener('click', () => {
    // 显示成功弹窗
    successModal.classList.remove('hidden');
    successModal.classList.add('flex');
    
    // 播放音乐
    if (!isMusicPlaying) {
        bgm.play().catch(error => {
            console.log('音乐播放需要用户交互:', error);
        });
        musicToggle.innerHTML = '<i class="fa fa-pause text-love-pink"></i>';
        isMusicPlaying = true;
    }
});

// 关闭弹窗
closeModal.addEventListener('click', () => {
    successModal.classList.add('hidden');
    successModal.classList.remove('flex');
});

// 再考虑一下按钮 - 有趣的交互
noBtn.addEventListener('mouseenter', () => {
    const randomX = Math.random() * 100 - 50;
    const randomY = Math.random() * 50 - 25;
    noBtn.style.transform = `translate(${randomX}px, ${randomY}px)`;
});

noBtn.addEventListener('click', () => {
    alert('我会一直等你，直到你愿意为止 ❤️');
});

// 发送消息功能
sendMessage.addEventListener('click', () => {
    const messageText = message.value.trim();
    if (messageText) {
        alert('你的消息已收到！我会好好珍藏这份心意 ❤️');
        message.value = '';
    } else {
        alert('请输入你想对我说的话');
    }
});

// 平滑滚动功能
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// 滚动时导航栏效果
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 100) {
        nav.classList.add('bg-white/90');
        nav.classList.remove('bg-white/80');
    } else {
        nav.classList.add('bg-white/80');
        nav.classList.remove('bg-white/90');
    }
});

// 图片加载动画
const images = document.querySelectorAll('img');

images.forEach(img => {
    img.style.opacity = '0';
    img.style.transform = 'scale(0.95)';
    img.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    
    img.onload = () => {
        img.style.opacity = '1';
        img.style.transform = 'scale(1)';
    };
});

// 页面加载动画
document.addEventListener('DOMContentLoaded', () => {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.8s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
    
    // 尝试自动播放音乐
    bgm.play().catch(error => {
        console.log('音乐播放需要用户交互:', error);
    });
});

// 滚动触发动画
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 为部分元素添加滚动动画
const animateElements = document.querySelectorAll('.timeline-item, .group');
animateElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(element);
});

// 爱心跟随鼠标效果
const createHeart = () => {
    const heart = document.createElement('div');
    heart.innerHTML = '<i class="fa fa-heart text-love-pink"></i>';
    heart.style.position = 'fixed';
    heart.style.pointerEvents = 'none';
    heart.style.zIndex = '100';
    heart.style.animation = 'float 3s ease-in-out forwards';
    heart.style.fontSize = '16px';
    document.body.appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 3000);
    
    return heart;
};

// 鼠标移动时创建爱心
document.addEventListener('mousemove', (e) => {
    if (Math.random() < 0.01) {
        const heart = createHeart();
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
    }
});

// 点击时创建爱心
document.addEventListener('click', (e) => {
    if (e.target.tagName !== 'BUTTON' && e.target.tagName !== 'TEXTAREA') {
        const heart = createHeart();
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        heart.style.fontSize = '24px';
    }
});