/* ============================================================
   MEMORY TIMELINE - Main Script
   All data is centralized at the top for easy editing
   ============================================================ */

// =============================================================
// 📝 CONFIGURATION - Edit these values to customize your site
// =============================================================

const CONFIG = {
    // Relationship start date (YYYY, MM-1, DD, HH, MM, SS)
    // Note: Month is 0-indexed (0 = January, 11 = December)
    relationshipStart: new Date(2023, 6, 6, 0, 0, 0), // 15 Jan 2024

    // Music settings
    music: {
        src: 'assets/music/Gives - นิทานในฝัน.mp3', // Change to your music file
        cover: 'assets/images/music-cover.jpg', // Change to your cover art
        title: 'นิทานในฝัน', // Song title
        artist: 'Gives' // Artist name
    },

    // Love letter content
    letter: {
        text: `ตั้งแต่แรกพบจนถึงวันนี้ ทุกช่วงเวลาที่เราได้ใช้ร่วมกันคือของขวัญที่มีค่าที่สุดในชีวิตของชั้น

เธอทำให้โลกของฉันสดใสขึ้นในทุกๆ วัน รอยยิ้มของเธอคือแรงบันดาลใจ เสียงหัวเราะของเธอคือเสียงดนตรีที่เพราะที่สุด

ขอบคุณที่รักกัน ขอบคุณที่เข้าใจ และขอบคุณที่เลือกที่จะเดินไปด้วยกัน

ไม่ว่าอนาคตข้างหน้าจะเป็นอย่างไร ชั้นจะอยู่เคียงข้างเต้อเสมอ`
    }
};

// =============================================================
// 📝 10 REASONS DATA - Edit the reasons here
// =============================================================

const reasonsData = [
    { image: 'assets/images/reason-1.jpg', text: 'รอยยิ้มของเต้อ ที่ทำให้โลกของชั้นสดใสทุกครั้ง' },
    { image: 'assets/images/reason-2.jpg', text: 'เสียงหัวเราะของเต้อ ที่เป็นดนตรีที่เพราะที่สุด' },
    { image: 'assets/images/reason-3.jpg', text: 'ความอบอุ่นของเต้อ ที่ทำให้ชั้นรู้สึกปลอดภัย' },
    { image: 'assets/images/reason-4.jpg', text: 'สายตาที่เต้อมองชั้น เหมือนชั้นเป็นคนพิเศษ' },
    { image: 'assets/images/reason-5.jpg', text: 'กำลังใจที่เต้อให้ ในวันที่ชั้นท้อ' },
    { image: 'assets/images/reason-6.jpg', text: 'ความเข้าใจของเต้อ ที่ทำให้เราไม่เคยทะเลาะกันรุนแรง' },
    { image: 'assets/images/reason-7.jpg', text: 'การที่เต้อทำให้ชั้นเป็นคนที่ดีขึ้นทุกวัน' },
    { image: 'assets/images/reason-8.jpg', text: 'เช้าที่ตื่นมาแล้วมีข้อความจากเต้อ' },
    { image: 'assets/images/reason-9.jpg', text: 'การที่เราเดินไปด้วยกัน ก้าวต่อก้าว' },
];

// =============================================================
// 📝 GALLERY DATA - Add or remove images here (6 images)
// =============================================================

const galleryData = [
    {
        src: 'assets/images/gallery-1.jpg',
        date: 'วันที่น่าจดจำ',
        caption: 'รอยยิ้มที่ชั้นรัก'
    },
    {
        src: 'assets/images/gallery-2.jpg',
        date: 'ช่วงเวลาพิเศษ',
        caption: 'วันที่ดีที่สุด'
    },
    {
        src: 'assets/images/gallery-3.jpg',
        date: 'ความทรงจำหวานๆ',
        caption: 'เต้อและชั้น'
    },
    {
        src: 'assets/images/gallery-4.jpg',
        date: 'วันที่อบอุ่น',
        caption: 'ข้างๆ กันเสมอ'
    },
    {
        src: 'assets/images/gallery-5.jpg',
        date: 'รักแท้',
        caption: 'หัวใจดวงเดียวกัน'
    },
    {
        src: 'assets/images/gallery-6.jpg',
        date: 'ตลอดไป',
        caption: 'ทุกนาทีมีค่า'
    }
];

// =============================================================
// 📝 MEMORY CARDS DATA - Add or remove cards here
// =============================================================

const memoryCardsData = [
    {
        icon: '💕',
        title: 'ความทรงจำแรก',
        description: 'ครั้งแรกที่เราได้พบกัน',
        date: 'วันที่เริ่มต้น',
        image: 'assets/images/memory-1.jpg', // Optional: set to empty string '' if no image
        detail: 'ชั้นทักไปขออิโมจิต้นไม้กับเตอร์'
    },
    {
        icon: '✈️',
        title: 'เดทแรก',
        description: 'ไปเที่ยวด้วยกัน',
        date: 'หลังสอบเสร็จ',
        image: 'assets/images/memory-2.jpg',
        detail: 'ไปดูหนังด้วยกันครั้งแรกที่เซนทรัลเรื่อง 4Kings'
    },
    {
        icon: '🎁',
        title: 'ของขวัญชิ้นแรก',
        description: 'ของขวัญที่เธอให้ฉัน',
        date: 'วันที่แสนพิเศษ',
        image: '',
        detail: 'ของขวัญชิ้นแรกที่เธอให้ มันไม่ใช่แค่สิ่งของ แต่มันคือความรักและความใส่ใจที่เธอมีให้ฉัน(ถุงยาง)'
    },
    {
        icon: '🍜',
        title: 'อาหารโปรด',
        description: 'อาหารที่เต้อชอบกิน',
        date: 'ตลอดมา',
        image: '',
        detail: 'เต้อชอบกินก๋วยเตี๋ยวกับชาเขียว'
    },
];

// =============================================================
// 🚀 APPLICATION
// =============================================================

document.addEventListener('DOMContentLoaded', () => {

    // ---- DOM References ----
    const loadingScreen = document.getElementById('loadingScreen');
    const heroSection = document.getElementById('heroSection');
    const mainContent = document.getElementById('mainContent');
    const startBtn = document.getElementById('startBtn');
    const restartBtn = document.getElementById('restartBtn');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');
    const cursor = document.getElementById('cursor');
    const cursorFollower = document.getElementById('cursorFollower');
    const floatingHearts = document.getElementById('floatingHearts');

    // ===========================================================
    // 1. LOADING SCREEN
    // ===========================================================
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
    }, 5500);

    // ===========================================================
    // 2. HERO SECTION - Start Button
    // ===========================================================
    startBtn.addEventListener('click', () => {
        heroSection.classList.add('fade-out');
        setTimeout(() => {
            heroSection.style.display = 'none';
            mainContent.classList.add('visible');
            // Trigger scroll reveal for visible items
            observeElements();
            // Start floating hearts
            startFloatingHearts();
        }, 1000);
    });

    restartBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setTimeout(() => {
            mainContent.classList.remove('visible');
            heroSection.style.display = 'flex';
            heroSection.classList.remove('fade-out');
        }, 500);
    });

    // ===========================================================
    // 3. CUSTOM CURSOR
    // ===========================================================
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            cursorFollower.style.left = e.clientX + 'px';
            cursorFollower.style.top = e.clientY + 'px';
        });

        document.addEventListener('mouseover', (e) => {
            const target = e.target;
            if (target.matches('a, button, .gallery-item, .memory-card, .envelope, .music-play-btn, .reason-card')) {
                cursorFollower.classList.add('hover');
            }
        });

        document.addEventListener('mouseout', (e) => {
            const target = e.target;
            if (target.matches('a, button, .gallery-item, .memory-card, .envelope, .music-play-btn, .reason-card')) {
                cursorFollower.classList.remove('hover');
            }
        });
    }

    // ===========================================================
    // 4. HERO PARTICLES
    // ===========================================================
    function createHeroParticles() {
        const container = document.getElementById('heroParticles');
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('span');
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 10 + 's';
            particle.style.animationDuration = (8 + Math.random() * 8) + 's';
            container.appendChild(particle);
        }
    }
    createHeroParticles();

    // ===========================================================
    // 5. 10 REASONS (แทน Timeline)
    // ===========================================================
    function renderReasons() {
        const grid = document.getElementById('reasonsGrid');
        grid.innerHTML = '';

        reasonsData.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'reason-card';
            card.setAttribute('data-index', index);

            card.innerHTML = `
                <span class="reason-number">${String(index + 1).padStart(2, '0')}</span>
                <div class="reason-image"></div>
                <span class="reason-icon">❤️</span>
                <p class="reason-text">${item.text}</p>
            `;

            // Handle image load error
            const imgDiv = card.querySelector('.reason-image');
            const img = new Image();
            img.onload = function() {
                imgDiv.style.backgroundImage = `url('${item.image}')`;
                imgDiv.classList.add('loaded');
            };
            img.onerror = function() {
                imgDiv.style.background = 'linear-gradient(135deg, #f472b6, #fb7185)';
                imgDiv.classList.add('loaded');
            };
            img.src = item.image;

            grid.appendChild(card);
        });
    }
    renderReasons();

    // ===========================================================
    // 6. GALLERY
    // ===========================================================
    function renderGallery() {
        const grid = document.getElementById('galleryGrid');
        grid.innerHTML = '';

        galleryData.forEach((item, index) => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.setAttribute('data-index', index);

            galleryItem.innerHTML = `
                <img src="${item.src}" alt="${item.caption}" loading="lazy" onerror="this.style.background='linear-gradient(135deg, #f472b6, #fb7185)'; this.style.minHeight='280px'; this.alt='${item.caption}'">
                <div class="gallery-overlay">
                    <h4>${item.caption}</h4>
                    <p>${item.date}</p>
                </div>
            `;

            galleryItem.addEventListener('click', () => openLightbox(index));
            grid.appendChild(galleryItem);
        });
    }
    renderGallery();

    // Lightbox
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxDate = document.getElementById('lightboxDate');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.querySelector('.lightbox-close');

    function openLightbox(index) {
        const item = galleryData[index];
        lightboxImg.src = item.src;
        lightboxImg.alt = item.caption;
        lightboxDate.textContent = item.date;
        lightboxCaption.textContent = item.caption;
        lightbox.classList.add('active');
        document.body.classList.add('no-scroll');
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeLightbox();
    });

    // ===========================================================
    // 7. MUSIC PLAYER
    // ===========================================================
    const audio = document.getElementById('audioPlayer');
    const playBtn = document.getElementById('musicPlayBtn');
    const playIcon = document.getElementById('playIcon');
    const pauseIcons = document.querySelectorAll('.pause-icon');
    const progressFill = document.getElementById('progressFill');
    const currentTimeEl = document.getElementById('currentTime');
    const totalTimeEl = document.getElementById('totalTime');
    const progressBar = document.querySelector('.progress-bar');
    const musicTitle = document.getElementById('musicTitle');
    const musicArtist = document.getElementById('musicArtist');
    const musicCover = document.getElementById('musicCover');

    // Set music data
    audio.src = CONFIG.music.src;
    musicTitle.textContent = CONFIG.music.title;
    musicArtist.textContent = CONFIG.music.artist;
    musicCover.src = CONFIG.music.cover;

    // Handle music cover load - show gradient as fallback
    musicCover.addEventListener('load', () => {
        musicCover.setAttribute('loaded', 'true');
    });

    let isPlaying = false;

    function togglePlay() {
        if (audio.paused) {
            audio.play();
            isPlaying = true;
            playIcon.style.display = 'none';
            pauseIcons.forEach(icon => icon.style.display = 'block');
        } else {
            audio.pause();
            isPlaying = false;
            playIcon.style.display = 'block';
            pauseIcons.forEach(icon => icon.style.display = 'none');
        }
    }

    playBtn.addEventListener('click', togglePlay);

    audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
            const progress = (audio.currentTime / audio.duration) * 100;
            progressFill.style.width = progress + '%';
        }
        currentTimeEl.textContent = formatTime(audio.currentTime);
    });

    audio.addEventListener('loadedmetadata', () => {
        totalTimeEl.textContent = formatTime(audio.duration);
    });

    audio.addEventListener('ended', () => {
        isPlaying = false;
        playIcon.style.display = 'block';
        pauseIcons.forEach(icon => icon.style.display = 'none');
        progressFill.style.width = '0%';
        currentTimeEl.textContent = '0:00';
    });

    progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        audio.currentTime = pos * audio.duration;
    });

    function formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return mins + ':' + (secs < 10 ? '0' : '') + secs;
    }

    // ===========================================================
    // 8. LOVE COUNTER
    // ===========================================================
    function updateCounter() {
        const now = new Date();
        const diff = now - CONFIG.relationshipStart;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        document.getElementById('daysCount').textContent = String(days).padStart(3, '0');
        document.getElementById('hoursCount').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutesCount').textContent = String(minutes).padStart(2, '0');
        document.getElementById('secondsCount').textContent = String(seconds).padStart(2, '0');
    }

    updateCounter();
    setInterval(updateCounter, 1000);

    // ===========================================================
    // 9. MEMORY CARDS
    // ===========================================================
    function renderMemoryCards() {
        const grid = document.getElementById('memoryCardsGrid');
        grid.innerHTML = '';

        memoryCardsData.forEach((item, index) => {
            const card = document.createElement('div');
            card.className = 'memory-card';
            card.setAttribute('data-index', index);

            card.innerHTML = `
                <span class="memory-card-icon">${item.icon}</span>
                <h3 class="memory-card-title">${item.title}</h3>
                <p class="memory-card-desc">${item.description}</p>
            `;

            card.addEventListener('click', () => openMemoryModal(index));
            grid.appendChild(card);
        });
    }
    renderMemoryCards();

    // Memory Modal
    const memoryModal = document.getElementById('memoryModal');
    const modalTitle = document.getElementById('memoryModalTitle');
    const modalDate = document.getElementById('memoryModalDate');
    const modalDesc = document.getElementById('memoryModalDesc');
    const modalImage = document.getElementById('memoryModalImage');
    const modalImageWrapper = document.getElementById('memoryModalImageWrapper');
    const modalClose = document.querySelector('.memory-modal-close');

    function openMemoryModal(index) {
        const item = memoryCardsData[index];
        modalTitle.textContent = item.title;
        modalDate.textContent = item.date;
        modalDesc.textContent = item.detail;

        // Show image if available
        if (item.image && item.image.length > 0) {
            modalImage.src = item.image;
            modalImage.style.display = 'block';
            modalImage.onerror = function() {
                modalImage.style.display = 'none';
            };
        } else {
            modalImage.style.display = 'none';
        }

        memoryModal.classList.add('active');
        document.body.classList.add('no-scroll');
    }

    function closeMemoryModal() {
        memoryModal.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }

    modalClose.addEventListener('click', closeMemoryModal);
    memoryModal.addEventListener('click', (e) => {
        if (e.target === memoryModal) closeMemoryModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeMemoryModal();
    });

    // ===========================================================
    // 10. LOVE LETTER
    // ===========================================================
    const envelopeWrapper = document.getElementById('envelopeWrapper');
    const letterText = document.getElementById('letterText');

    // Set letter content
    letterText.textContent = CONFIG.letter.text;

    envelopeWrapper.addEventListener('click', () => {
        envelopeWrapper.classList.toggle('open');
    });

    // ===========================================================
    // 11. FINAL SECTION - Starfield & Shooting Stars
    // ===========================================================
    function createStarfield() {
        const starfield = document.getElementById('starfield');
        for (let i = 0; i < 200; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.setProperty('--duration', (2 + Math.random() * 4) + 's');
            star.style.animationDelay = Math.random() * 4 + 's';
            star.style.width = (1 + Math.random() * 2) + 'px';
            star.style.height = star.style.width;
            starfield.appendChild(star);
        }
    }
    createStarfield();

    function createShootingStar() {
        const container = document.getElementById('shootingStars');
        const star = document.createElement('div');
        star.className = 'shooting-star';
        star.style.top = Math.random() * 50 + '%';
        star.style.left = (60 + Math.random() * 40) + '%';
        star.style.setProperty('--shoot-duration', (1 + Math.random() * 2) + 's');
        star.style.animationDelay = '0s';
        container.appendChild(star);

        setTimeout(() => {
            star.remove();
        }, 3000);
    }

    // Create shooting stars periodically
    setInterval(() => {
        if (isElementInViewport(document.getElementById('finalSection'))) {
            createShootingStar();
        }
    }, 3000);

    // Initial shooting stars
    setTimeout(() => {
        createShootingStar();
        setTimeout(createShootingStar, 1000);
        setTimeout(createShootingStar, 2000);
    }, 1000);

    // ===========================================================
    // 12. FLOATING HEARTS
    // ===========================================================
    function startFloatingHearts() {
        const hearts = ['❤️', '💕', '💗', '💖', '💝'];
        setInterval(() => {
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
            heart.style.left = Math.random() * 100 + '%';
            heart.style.fontSize = (0.8 + Math.random() * 1.2) + 'rem';
            heart.style.animationDuration = (8 + Math.random() * 12) + 's';
            floatingHearts.appendChild(heart);

            setTimeout(() => {
                heart.remove();
            }, 20000);
        }, 2000);
    }

    // ===========================================================
    // 13. SCROLL PROGRESS BAR & BACK TO TOP
    // ===========================================================
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        scrollProgress.style.width = progress + '%';

        // Back to top button
        if (scrollTop > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===========================================================
    // 14. SCROLL REVEAL (Intersection Observer)
    // ===========================================================
    function observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        // Observe reason cards
        document.querySelectorAll('.reason-card').forEach(card => {
            observer.observe(card);
        });

        // Observe gallery items
        document.querySelectorAll('.gallery-item').forEach(item => {
            observer.observe(item);
        });

        // Observe memory cards
        document.querySelectorAll('.memory-card').forEach(card => {
            observer.observe(card);
        });

        // Observe sections for reveal animations
        document.querySelectorAll('.section').forEach(section => {
            section.classList.add('reveal');
            observer.observe(section);
        });
    }

    // ===========================================================
    // 15. PARALLAX EFFECT
    // ===========================================================
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        // Parallax for final section
        const finalSection = document.getElementById('finalSection');
        const finalRect = finalSection.getBoundingClientRect();
        if (finalRect.top < window.innerHeight && finalRect.bottom > 0) {
            const offset = window.innerHeight - finalRect.top;
            document.querySelectorAll('.star').forEach(star => {
                const speed = 0.02 + Math.random() * 0.05;
                star.style.transform = `translateY(${offset * speed}px)`;
            });
        }
    });

    // ===========================================================
    // 16. UTILITY FUNCTIONS
    // ===========================================================
    function isElementInViewport(el) {
        const rect = el.getBoundingClientRect();
        return (
            rect.top < window.innerHeight &&
            rect.bottom > 0
        );
    }

    // ===========================================================
    // 17. INITIALIZATION
    // ===========================================================
    console.log('❤️ Memory Timeline loaded successfully!');
    console.log('💡 Edit the data arrays in script.js to customize your site.');
});