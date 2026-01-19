// Navigation Toggle for Mobile
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll(".nav-menu a");
navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// ==================== Image Slider ====================
class ImageSlider {
  constructor() {
    this.slides = document.querySelectorAll(".slide");
    this.prevBtn = document.getElementById("prevBtn");
    this.nextBtn = document.getElementById("nextBtn");
    this.dotsContainer = document.getElementById("sliderDots");
    this.currentSlide = 0;
    this.slideInterval = null;

    this.init();
  }

  init() {
    // Create dots
    this.createDots();

    // Set up event listeners
    this.prevBtn.addEventListener("click", () => this.prevSlide());
    this.nextBtn.addEventListener("click", () => this.nextSlide());

    // Add keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") this.prevSlide();
      if (e.key === "ArrowRight") this.nextSlide();
    });

    // Add touch/swipe support
    this.addSwipeSupport();

    // Start auto-play
    this.startAutoPlay();

    // Pause on hover
    const heroSlider = document.querySelector(".hero-slider");
    heroSlider.addEventListener("mouseenter", () => this.stopAutoPlay());
    heroSlider.addEventListener("mouseleave", () => this.startAutoPlay());
  }

  createDots() {
    this.slides.forEach((_, index) => {
      const dot = document.createElement("div");
      dot.classList.add("slider-dot");
      if (index === 0) dot.classList.add("active");
      dot.addEventListener("click", () => this.goToSlide(index));
      this.dotsContainer.appendChild(dot);
    });
    this.dots = document.querySelectorAll(".slider-dot");
  }

  goToSlide(n) {
    this.slides[this.currentSlide].classList.remove("active");
    this.dots[this.currentSlide].classList.remove("active");

    this.currentSlide = n;
    if (this.currentSlide >= this.slides.length) this.currentSlide = 0;
    if (this.currentSlide < 0) this.currentSlide = this.slides.length - 1;

    this.slides[this.currentSlide].classList.add("active");
    this.dots[this.currentSlide].classList.add("active");
  }

  nextSlide() {
    this.goToSlide(this.currentSlide + 1);
  }

  prevSlide() {
    this.goToSlide(this.currentSlide - 1);
  }

  startAutoPlay() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000); // Change slide every 5 seconds
  }

  stopAutoPlay() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
      this.slideInterval = null;
    }
  }

  addSwipeSupport() {
    const slider = document.querySelector(".hero-slider");
    let startX = 0;
    let endX = 0;

    slider.addEventListener("touchstart", (e) => {
      startX = e.touches[0].clientX;
    });

    slider.addEventListener("touchmove", (e) => {
      endX = e.touches[0].clientX;
    });

    slider.addEventListener("touchend", () => {
      const diff = startX - endX;
      if (Math.abs(diff) > 50) {
        // Minimum swipe distance
        if (diff > 0) {
          this.nextSlide();
        } else {
          this.prevSlide();
        }
      }
    });
  }
}
// ==================================================

// Exchange Rates - Mock Data (실제 API 연동 시 교체)
// This section is now replaced with gallery categories
// const exchangeRates = { ... }

// Currency Exchange Update
function updateCurrencyRates() {
  // Mock data - 실제로는 API에서 가져옴
  const rates = {
    usd: { rate: 1320.5, change: 5.3, percent: 0.4 },
    eur: { rate: 1450.8, change: 8.2, percent: 0.57 },
    jpy: { rate: 900.25, change: -2.1, percent: -0.23 },
    cny: { rate: 185.6, change: 1.5, percent: 0.82 },
  };

  // Update USD
  if (document.getElementById("usd-rate")) {
    document.getElementById(
      "usd-rate"
    ).textContent = `₩${rates.usd.rate.toFixed(2)}`;
    document.getElementById("usd-change").textContent = `${
      rates.usd.change > 0 ? "▲" : "▼"
    } ${Math.abs(rates.usd.change).toFixed(2)} (${rates.usd.percent}%)`;
    document.getElementById("usd-change").className = `currency-change ${
      rates.usd.change > 0 ? "positive" : "negative"
    }`;
  }

  // Update EUR
  if (document.getElementById("eur-rate")) {
    document.getElementById(
      "eur-rate"
    ).textContent = `₩${rates.eur.rate.toFixed(2)}`;
    document.getElementById("eur-change").textContent = `${
      rates.eur.change > 0 ? "▲" : "▼"
    } ${Math.abs(rates.eur.change).toFixed(2)} (${rates.eur.percent}%)`;
    document.getElementById("eur-change").className = `currency-change ${
      rates.eur.change > 0 ? "positive" : "negative"
    }`;
  }

  // Update JPY
  if (document.getElementById("jpy-rate")) {
    document.getElementById(
      "jpy-rate"
    ).textContent = `₩${rates.jpy.rate.toFixed(2)}`;
    document.getElementById("jpy-change").textContent = `${
      rates.jpy.change > 0 ? "▲" : "▼"
    } ${Math.abs(rates.jpy.change).toFixed(2)} (${Math.abs(
      rates.jpy.percent
    )}%)`;
    document.getElementById("jpy-change").className = `currency-change ${
      rates.jpy.change > 0 ? "positive" : "negative"
    }`;
  }

  // Update CNY
  if (document.getElementById("cny-rate")) {
    document.getElementById(
      "cny-rate"
    ).textContent = `₩${rates.cny.rate.toFixed(2)}`;
    document.getElementById("cny-change").textContent = `${
      rates.cny.change > 0 ? "▲" : "▼"
    } ${Math.abs(rates.cny.change).toFixed(2)} (${rates.cny.percent}%)`;
    document.getElementById("cny-change").className = `currency-change ${
      rates.cny.change > 0 ? "positive" : "negative"
    }`;
  }

  // Update time
  if (document.getElementById("update-time")) {
    const now = new Date();
    const timeString = now.toLocaleString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    document.getElementById("update-time").textContent = timeString;
  }
}

// World Cities Time and Weather
const cities = [
  { id: "nyc", timezone: "America/New_York", name: "New York" },
  { id: "fra", timezone: "Europe/Paris", name: "Frankfurt" },
  { id: "tyo", timezone: "Asia/Tokyo", name: "Tokyo" },
  { id: "pek", timezone: "Asia/Shanghai", name: "Beijing" },
];

function updateCityTime(cityId, timezone) {
  const now = new Date();
  const timeString = now.toLocaleTimeString("en-US", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const timeElement = document.getElementById(`${cityId}-time`);
  if (timeElement) {
    timeElement.textContent = timeString;
  }
}

function updateCityWeather(cityId) {
  // Mock weather data (실제 API 연동 시 교체)
  const weatherOptions = ["☀️ 맑음", "⛅ 구름", "🌧️ 비", "❄️ 눈", "🌤️ 화창"];
  const temperatures = ["15°C", "18°C", "22°C", "25°C", "28°C", "12°C"];

  const randomWeather =
    weatherOptions[Math.floor(Math.random() * weatherOptions.length)];
  const randomTemp =
    temperatures[Math.floor(Math.random() * temperatures.length)];

  const weatherElement = document.getElementById(`${cityId}-weather`);
  if (weatherElement) {
    weatherElement.textContent = `${randomWeather} ${randomTemp}`;
  }
}

function updateAllCities() {
  cities.forEach((city) => {
    updateCityTime(city.id, city.timezone);
    updateCityWeather(city.id);
  });
}

// Date Picker - Set minimum date to today
function setupDatePickers() {
  const today = new Date().toISOString().split("T")[0];
  const departureInput = document.getElementById("departure");
  const arrivalInput = document.getElementById("arrival");

  if (departureInput) {
    departureInput.min = today;
    departureInput.addEventListener("change", (e) => {
      if (arrivalInput) {
        arrivalInput.min = e.target.value;
      }
    });
  }

  if (arrivalInput) {
    arrivalInput.min = today;
  }
}

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Hero Section Animation
function animateHero() {
  const heroTitle = document.querySelector(".hero-title");
  const heroSubtitle = document.querySelector(".hero-subtitle");
  const heroButton = document.querySelector(".btn-primary");

  // Animations are now handled by CSS
}

// Add animation keyframes dynamically
const style = document.createElement("style");
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
        }
        50% {
            transform: scale(1.05);
        }
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: scale(1.1);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);

// Card Hover Effects
function setupCardEffects() {
  const cards = document.querySelectorAll(
    ".rate-card, .city-card, .planner-card"
  );

  cards.forEach((card) => {
    card.addEventListener("mouseenter", function () {
      this.style.transition = "all 0.3s ease";
    });
  });
}

// Travel Planner Button Handler
function setupTravelPlanner() {
  const plannerButton = document.querySelector(".btn-secondary");

  if (plannerButton) {
    plannerButton.addEventListener("click", () => {
      const departure = document.getElementById("departure").value;
      const arrival = document.getElementById("arrival").value;

      if (departure && arrival) {
        const departDate = new Date(departure);
        const arrivalDate = new Date(arrival);
        const days = Math.ceil(
          (arrivalDate - departDate) / (1000 * 60 * 60 * 24)
        );

        if (days > 0) {
          alert(
            `🌍 여행 계획이 시작되었습니다!\n\n출발: ${departure}\n도착: ${arrival}\n여행 기간: ${days}일`
          );
        } else {
          alert("⚠️ 도착 날짜는 출발 날짜 이후여야 합니다.");
        }
      } else {
        alert("⚠️ 출발일과 도착일을 모두 선택해주세요.");
      }
    });
  }
}

// Travel Tips Accordion
function setupTravelTips() {
  const tipHeaders = document.querySelectorAll(".tip-header");

  tipHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const tipItem = header.parentElement;
      const isActive = tipItem.classList.contains("active");

      // Close all other tips
      document.querySelectorAll(".tip-item").forEach((item) => {
        item.classList.remove("active");
      });

      // Toggle current tip
      if (!isActive) {
        tipItem.classList.add("active");
      }
    });
  });
}

// Partners Logo Animation on Scroll
function setupPartnersAnimation() {
  const partnerLogos = document.querySelectorAll(".partner-logo");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }, index * 100);
        }
      });
    },
    { threshold: 0.1 }
  );

  partnerLogos.forEach((logo) => {
    logo.style.opacity = "0";
    logo.style.transform = "translateY(30px)";
    logo.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(logo);
  });
}

// Gallery Category Cards Click Handler
function setupGalleryCards() {
  const rateCards = document.querySelectorAll(".rate-card");

  rateCards.forEach((card) => {
    card.addEventListener("click", () => {
      const category = card.querySelector("h3").textContent;
      alert(
        `🎨 "${category}" 카테고리 갤러리를 탐색합니다!\n\n(실제 구현 시 해당 카테고리 페이지로 이동합니다)`
      );
      // 실제 구현 시: window.location.href = `/gallery?category=${category}`;
    });
  });
}

// Get Started Button Handler
function setupGetStarted() {
  // Search functionality removed as we now have hero search
}

// Hero Search Functionality
function setupHeroSearch() {
  const searchTabs = document.querySelectorAll(".search-tab");
  const searchButton = document.querySelector(".search-button");
  const searchInput = document.getElementById("heroSearch");

  // Tab switching
  searchTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      searchTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const tabType = tab.dataset.tab;
      let placeholder = "";

      switch (tabType) {
        case "all":
          placeholder = "여행지, 출갤러리, 호텔 등";
          break;
        case "hotel":
          placeholder = "호텔명, 지역명을 검색하세요";
          break;
        case "gallery":
          placeholder = "갤러리, 박물관을 검색하세요";
          break;
        case "restaurant":
          placeholder = "음식점, 카페를 검색하세요";
          break;
      }

      searchInput.placeholder = placeholder;
    });
  });

  // Search button click
  searchButton.addEventListener("click", performSearch);

  // Enter key press
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      performSearch();
    }
  });

  function performSearch() {
    const query = searchInput.value.trim();
    const activeTab = document.querySelector(".search-tab.active");
    const tabType = activeTab ? activeTab.dataset.tab : "all";

    if (query) {
      alert(
        `🔍 검색 중...\n\n카테고리: ${getTabName(
          tabType
        )}\n검색어: ${query}\n\n(실제 검색 기능은 백엔드 연동 시 작동합니다)`
      );
      // 실제 구현 시: window.location.href = `/search?q=${query}&type=${tabType}`;
    } else {
      alert("⚠️ 검색어를 입력해주세요.");
      searchInput.focus();
    }
  }

  function getTabName(tabType) {
    const names = {
      all: "전체 검색",
      hotel: "호텔",
      gallery: "출갤러리",
      restaurant: "음식점",
    };
    return names[tabType] || "전체 검색";
  }
}

// Scroll Animation Observer
function setupScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  const animatedElements = document.querySelectorAll(
    ".rate-card, .city-card, .planner-card"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Initialize image slider
  const slider = new ImageSlider();

  // Update city times and weather
  updateAllCities();

  // Update currency rates
  updateCurrencyRates();

  // Update currency rates every 30 seconds
  setInterval(updateCurrencyRates, 30000);

  // Update times every minute
  setInterval(() => {
    cities.forEach((city) => {
      updateCityTime(city.id, city.timezone);
    });
  }, 60000);

  // Update weather every 10 minutes
  setInterval(() => {
    cities.forEach((city) => {
      updateCityWeather(city.id);
    });
  }, 600000);

  // Setup date pickers
  setupDatePickers();

  // Setup animations
  animateHero();
  setupCardEffects();
  setupScrollAnimations();

  // Setup button handlers
  setupTravelPlanner();
  setupGetStarted();

  // Setup Hero Search
  setupHeroSearch();

  // Setup Travel Tips accordion
  setupTravelTips();

  // Setup Partners animation
  setupPartnersAnimation();

  // Setup Gallery Cards interaction
  setupGalleryCards();

  console.log("🌍 WorldTripClub initialized successfully!");
});

// Handle window resize
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // Close mobile menu on resize to desktop
    if (window.innerWidth > 768) {
      navMenu.classList.remove("active");
    }
  }, 250);
});

// Add loading animation
window.addEventListener("load", () => {
  document.body.style.opacity = "0";
  setTimeout(() => {
    document.body.style.transition = "opacity 0.5s ease";
    document.body.style.opacity = "1";
  }, 100);
});

// Sticky Search Bar on Scroll
function setupStickySearch() {
  const stickySearch = document.getElementById("stickySearch");
  const heroSection = document.querySelector(".hero");
  const stickySearchInput = document.getElementById("stickySearchInput");
  const stickySearchButton = document.querySelector(".sticky-search-button");

  if (!stickySearch || !heroSection) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  function updateStickySearch() {
    const heroBottom = heroSection.offsetTop + heroSection.offsetHeight;
    const scrollY = window.scrollY;

    // Show sticky search when scrolled past hero section
    if (scrollY > heroBottom) {
      stickySearch.classList.add("visible");
    } else {
      stickySearch.classList.remove("visible");
    }

    lastScrollY = scrollY;
    ticking = false;
  }

  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(updateStickySearch);
      ticking = true;
    }
  });

  // Sticky search button functionality
  if (stickySearchButton) {
    stickySearchButton.addEventListener("click", () => {
      performStickySearch();
    });
  }

  // Sticky search input enter key
  if (stickySearchInput) {
    stickySearchInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        performStickySearch();
      }
    });
  }

  function performStickySearch() {
    const query = stickySearchInput.value.trim();
    if (query) {
      alert(
        `🔍 검색 중...\n\n검색어: ${query}\n\n(실제 검색 기능은 백엔드 연동 시 작동합니다)`
      );
      // 실제 구현 시: window.location.href = `/search?q=${query}`;
    } else {
      alert("⚠️ 검색어를 입력해주세요.");
      stickySearchInput.focus();
    }
  }

  // Initial check
  updateStickySearch();
}

// Currency and Language Selector Handlers
function setupFooterSelectors() {
  const currencySelector = document.getElementById("currencySelector");
  const languageSelector = document.getElementById("languageSelector");

  if (currencySelector) {
    currencySelector.addEventListener("change", (e) => {
      const selectedCurrency = e.target.value;
      console.log(`Currency changed to: ${selectedCurrency}`);
      // 실제 구현 시: 통화 변경 로직 추가
      // updateCurrencyDisplay(selectedCurrency);
    });
  }

  if (languageSelector) {
    languageSelector.addEventListener("change", (e) => {
      const selectedLanguage = e.target.value;
      console.log(`Language changed to: ${selectedLanguage}`);
      // 실제 구현 시: 언어 변경 로직 추가
      // changeLanguage(selectedLanguage);
    });
  }
}

// Initialize sticky search and footer selectors
document.addEventListener("DOMContentLoaded", () => {
  setupStickySearch();
  setupFooterSelectors();
});

// ================================
// Board Management (게시판 관리)
// ================================
class BoardManager {
  constructor() {
    this.storageKey = "worldTripBoardPosts";
    this.posts = this.loadPosts();
    this.editingId = null;
    this.init();
  }

  init() {
    this.renderBoard();
    this.setupEventListeners();
  }

  loadPosts() {
    const stored = localStorage.getItem(this.storageKey);
    return stored ? JSON.parse(stored) : [];
  }

  savePosts() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.posts));
  }

  setupEventListeners() {
    // 글쓰기 버튼
    const btnWrite = document.getElementById("btnWrite");
    if (btnWrite) {
      btnWrite.addEventListener("click", () => this.openModal());
    }

    // 모달 닫기
    const modalClose = document.getElementById("modalClose");
    const btnCancel = document.getElementById("btnCancel");
    const modal = document.getElementById("boardModal");

    if (modalClose) {
      modalClose.addEventListener("click", () => this.closeModal());
    }

    if (btnCancel) {
      btnCancel.addEventListener("click", () => this.closeModal());
    }

    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          this.closeModal();
        }
      });
    }

    // 폼 제출
    const boardForm = document.getElementById("boardForm");
    if (boardForm) {
      boardForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.savePost();
      });
    }
  }

  openModal(postId = null) {
    const modal = document.getElementById("boardModal");
    const modalTitle = document.getElementById("modalTitle");
    const form = document.getElementById("boardForm");

    if (postId) {
      this.editingId = postId;
      const post = this.posts.find((p) => p.id === postId);
      if (post) {
        document.getElementById("postTitle").value = post.title;
        document.getElementById("postAuthor").value = post.author;
        document.getElementById("postContent").value = post.content;
        modalTitle.textContent = "글 수정";
      }
    } else {
      this.editingId = null;
      form.reset();
      modalTitle.textContent = "글쓰기";
    }

    modal.classList.add("active");
    document.getElementById("postTitle").focus();
  }

  closeModal() {
    const modal = document.getElementById("boardModal");
    modal.classList.remove("active");
    this.editingId = null;
    document.getElementById("boardForm").reset();
  }

  savePost() {
    const title = document.getElementById("postTitle").value.trim();
    const author = document.getElementById("postAuthor").value.trim();
    const content = document.getElementById("postContent").value.trim();

    if (!title || !author || !content) {
      alert("모든 필드를 입력해주세요.");
      return;
    }

    if (this.editingId) {
      // 수정
      const index = this.posts.findIndex((p) => p.id === this.editingId);
      if (index !== -1) {
        this.posts[index] = {
          ...this.posts[index],
          title,
          author,
          content,
          updatedAt: new Date().toISOString(),
        };
      }
    } else {
      // 새 글 작성
      const newPost = {
        id: Date.now().toString(),
        title,
        author,
        content,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      this.posts.unshift(newPost);
    }

    this.savePosts();
    this.renderBoard();
    this.closeModal();
  }

  editPost(postId) {
    this.openModal(postId);
  }

  deletePost(postId) {
    if (confirm("정말 삭제하시겠습니까?")) {
      this.posts = this.posts.filter((p) => p.id !== postId);
      this.savePosts();
      this.renderBoard();
    }
  }

  viewPost(postId) {
    const post = this.posts.find((p) => p.id === postId);
    if (post) {
      alert(
        `제목: ${post.title}\n작성자: ${post.author}\n작성일: ${this.formatDate(post.createdAt)}\n\n내용:\n${post.content}`
      );
    }
  }

  formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString("ko-KR", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  renderBoard() {
    const tbody = document.getElementById("boardListBody");
    if (!tbody) return;

    if (this.posts.length === 0) {
      tbody.innerHTML = `
        <tr>
          <td colspan="5" class="empty-board">
            <div class="empty-board-icon">📝</div>
            <p>아직 작성된 글이 없습니다. 첫 번째 글을 작성해보세요!</p>
          </td>
        </tr>
      `;
      return;
    }

    tbody.innerHTML = this.posts
      .map(
        (post, index) => `
        <tr>
          <td class="col-no">${this.posts.length - index}</td>
          <td class="col-title">
            <a href="#" class="board-title-link" onclick="boardManager.viewPost('${post.id}'); return false;">
              ${this.escapeHtml(post.title)}
            </a>
          </td>
          <td class="col-author">${this.escapeHtml(post.author)}</td>
          <td class="col-date">${this.formatDate(post.createdAt)}</td>
          <td class="col-actions">
            <div class="board-actions-btns">
              <button class="btn-edit" onclick="boardManager.editPost('${post.id}')">수정</button>
              <button class="btn-delete" onclick="boardManager.deletePost('${post.id}')">삭제</button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");
  }

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
}

// ================================
// AI Consultation (AI 상담)
// ================================
class AIConsultant {
  constructor() {
    this.messages = [];
    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadChatHistory();
  }

  setupEventListeners() {
    const chatSend = document.getElementById("chatSend");
    const chatInput = document.getElementById("chatInput");
    const chatClear = document.getElementById("chatClear");

    if (chatSend) {
      chatSend.addEventListener("click", () => this.sendMessage());
    }

    if (chatInput) {
      chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          this.sendMessage();
        }
      });
    }

    if (chatClear) {
      chatClear.addEventListener("click", () => this.clearChat());
    }
  }

  loadChatHistory() {
    const stored = localStorage.getItem("worldTripAIChat");
    if (stored) {
      try {
        this.messages = JSON.parse(stored);
        this.renderMessages();
      } catch (e) {
        console.error("Failed to load chat history:", e);
      }
    }
  }

  saveChatHistory() {
    localStorage.setItem("worldTripAIChat", JSON.stringify(this.messages));
  }

  async sendMessage() {
    const chatInput = document.getElementById("chatInput");
    const message = chatInput.value.trim();

    if (!message) return;

    // 사용자 메시지 추가
    this.addMessage("user", message);
    chatInput.value = "";

    // AI 응답 생성 (시뮬레이션)
    const response = await this.generateAIResponse(message);
    this.addMessage("bot", response);
  }

  addMessage(type, text) {
    const message = {
      type,
      text,
      timestamp: new Date().toISOString(),
    };
    this.messages.push(message);
    this.renderMessages();
    this.saveChatHistory();
    this.scrollToBottom();
  }

  generateAIResponse(userMessage) {
    // 시뮬레이션 AI 응답 (실제로는 API를 호출해야 함)
    return new Promise((resolve) => {
      setTimeout(() => {
        const lowerMessage = userMessage.toLowerCase();
        let response = "";

        if (lowerMessage.includes("여행지") || lowerMessage.includes("추천")) {
          response = this.getTravelRecommendation();
        } else if (
          lowerMessage.includes("비자") ||
          lowerMessage.includes("입국")
        ) {
          response = this.getVisaInfo();
        } else if (
          lowerMessage.includes("숙소") ||
          lowerMessage.includes("호텔")
        ) {
          response = this.getAccommodationInfo();
        } else if (
          lowerMessage.includes("예산") ||
          lowerMessage.includes("비용") ||
          lowerMessage.includes("가격")
        ) {
          response = this.getBudgetInfo();
        } else if (
          lowerMessage.includes("날씨") ||
          lowerMessage.includes("기후")
        ) {
          response = this.getWeatherInfo();
        } else if (
          lowerMessage.includes("음식") ||
          lowerMessage.includes("식당")
        ) {
          response = this.getFoodInfo();
        } else if (
          lowerMessage.includes("안전") ||
          lowerMessage.includes("주의")
        ) {
          response = this.getSafetyInfo();
        } else {
          response = this.getGeneralResponse();
        }

        resolve(response);
      }, 500); // AI 응답 시뮬레이션 지연
    });
  }

  getTravelRecommendation() {
    const recommendations = [
      `추천 여행지를 알려드리겠습니다! 🌍

다음 여행지들을 추천해드립니다:

1️⃣ **일본 (도쿄, 오사카, 교토)**
   - 벚꽃, 온천, 맛집 탐방
   - 쇼핑과 문화 체험

2️⃣ **유럽 (프랑스, 이탈리아, 스페인)**
   - 예술과 역사 탐방
   - 로맨틱한 도시 여행

3️⃣ **동남아시아 (태국, 베트남, 싱가포르)**
   - 저렴한 가격대
   - 아름다운 해변과 문화

어떤 여행 스타일을 선호하시나요? 더 자세한 정보가 필요하시면 말씀해주세요! ✈️`,

      `여행지 추천을 도와드리겠습니다! 🌎

현재 인기 있는 여행지는 다음과 같습니다:

✨ **단기 여행 (3-5일)**
- 일본: 도쿄, 오사카
- 홍콩, 싱가포르

✨ **중기 여행 (1-2주)**
- 유럽 3개국 일주
- 미국 서부 지역

✨ **장기 여행 (2주 이상)**
- 유럽 전역 투어
- 동남아시아 여러 국가

어느 기간으로 여행을 계획 중이신가요?`,
    ];
    return recommendations[Math.floor(Math.random() * recommendations.length)];
  }

  getVisaInfo() {
    return `비자 정보에 대해 알려드리겠습니다! 📋

**비자 없는 국가:**
- 일본: 90일 무비자
- 유럽 (쉥겐 지역): 90일 무비자
- 싱가포르: 90일 무비자

**전자비자 (e-Visa) 필요:**
- 인도: 온라인 신청 가능
- 호주: 온라인 신청 가능
- 터키: 온라인 신청 가능

**대사관 방문 필요:**
- 중국: 대사관 방문
- 러시아: 대사관 방문

※ 여권 유효기간이 6개월 이상 남아있어야 합니다.
※ 최신 정보는 외교부 웹사이트에서 확인하시기 바랍니다.`;
  }

  getAccommodationInfo() {
    return `숙소 정보를 안내해드리겠습니다! 🏨

**숙소 선택 팁:**
1. 위치: 대중교통 접근성 확인
2. 가격: 시즌에 따라 가격 변동 큼
3. 리뷰: 최근 리뷰 확인 필수

**추천 플랫폼:**
- 호텔: Booking.com, Agoda
- 게스트하우스: Hostelworld
- 아파트: Airbnb

**예약 시기:**
- 성수기: 2-3개월 전 예약
- 비수기: 1-2개월 전 예약 가능

어느 지역의 숙소 정보가 필요하신가요?`;
  }

  getBudgetInfo() {
    return `여행 예산 정보를 공유해드리겠습니다! 💰

**일본 (1주일 기준):**
- 항공권: 60만원~100만원
- 숙소: 10만원~20만원/박
- 식비: 3만원~5만원/일
- 교통비: 5만원~10만원/일
- 합계: 약 150만원~300만원

**유럽 (1주일 기준):**
- 항공권: 100만원~150만원
- 숙소: 10만원~30만원/박
- 식비: 5만원~8만원/일
- 교통비: 10만원~15만원/일
- 합계: 약 250만원~400만원

**동남아시아 (1주일 기준):**
- 항공권: 30만원~60만원
- 숙소: 3만원~10만원/박
- 식비: 2만원~3만원/일
- 교통비: 2만원~5만원/일
- 합계: 약 80만원~150만원

예산에 맞는 여행지를 추천해드릴 수 있습니다!`;
  }

  getWeatherInfo() {
    return `날씨 정보를 안내해드리겠습니다! ☀️

**여행 시기별 날씨:**

**봄 (3-5월):**
- 일본: 벚꽃 시즌, 쾌적
- 유럽: 따뜻하고 쾌적
- 동남아: 건기, 덥지만 습도 낮음

**여름 (6-8월):**
- 일본: 장마철, 덥고 습함
- 유럽: 여름 성수기, 따뜻
- 동남아: 우기, 비가 많이 옴

**가을 (9-11월):**
- 일본: 단풍 시즌, 쾌적
- 유럽: 가을 분위기, 쾌적
- 동남아: 건기 시작, 쾌적

**겨울 (12-2월):**
- 일본: 눈 내림, 추움
- 유럽: 추움, 크리스마스 분위기
- 동남아: 건기, 시원함

어느 시기에 어디를 방문 예정이신가요?`;
  }

  getFoodInfo() {
    return `맛집 정보를 공유해드리겠습니다! 🍽️

**각 지역 추천 음식:**

**일본:**
- 스시, 라멘, 돈카츠
- 카이세키 요리, 오코노미야키

**유럽:**
- 프랑스: 와인, 치즈, 크루아상
- 이탈리아: 파스타, 피자, 젤라토
- 스페인: 타파스, 파에야

**동남아시아:**
- 태국: 톰얌쿵, 팟타이, 마사만 커리
- 베트남: 쌀국수, 반미, 볶음밥

**식당 찾기 팁:**
- 로컬 레스토랑: 현지인들이 많이 가는 곳
- 길거리 음식: 저렴하고 맛있음
- 미쉐린 가이드: 유명 식당 찾기

어떤 음식에 관심이 있으신가요?`;
  }

  getSafetyInfo() {
    return `안전 정보를 안내해드리겠습니다! 🛡️

**여행 안전 수칙:**

1. **여권 관리**
   - 복사본 보관 (클라우드, 이메일)
   - 원본은 호텔 안전금고에 보관

2. **소지품 관리**
   - 귀중품은 최소한만 소지
   - 백팩은 앞으로 메기

3. **교통 안전**
   - 공식 택시만 이용
   - 야간 혼자 이동 피하기

4. **음식 안전**
   - 생수는 구매해서 마시기
   - 길거리 음식은 신중히 선택

5. **긴급 연락처**
   - 한국 대사관 연락처 확인
   - 여행자 보험 가입 권장

**여행경보 확인:**
외교부 해외안전여행 사이트에서 최신 여행경보를 확인하세요.

더 궁금한 점이 있으시면 언제든 물어보세요!`;
  }

  getGeneralResponse() {
    const responses = [
      `안녕하세요! 여행 관련해서 무엇이든 물어보세요! 🌍

다음과 같은 정보를 제공해드릴 수 있습니다:
- 여행지 추천
- 비자 정보
- 숙소 정보
- 예산 계획
- 날씨 정보
- 맛집 정보
- 안전 정보

구체적으로 어떤 여행을 계획 중이신가요?`,

      `여행 계획을 도와드리겠습니다! ✈️

궁금하신 내용을 자세히 알려주시면 더 정확한 정보를 제공해드릴 수 있습니다.

예를 들어:
- "일본 여행 추천해줘"
- "유럽 여행 비자 어떻게 해?"
- "태국 여행 예산은?"
- "파리 날씨는 어때?"

원하시는 정보를 말씀해주세요!`,
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  renderMessages() {
    const chatMessages = document.getElementById("chatMessages");
    if (!chatMessages) return;

    chatMessages.innerHTML = this.messages
      .map((msg) => {
        const isUser = msg.type === "user";
        const time = new Date(msg.timestamp).toLocaleTimeString("ko-KR", {
          hour: "2-digit",
          minute: "2-digit",
        });

        return `
          <div class="message ${msg.type}-message">
            <div class="message-avatar">${isUser ? "👤" : "🤖"}</div>
            <div class="message-content">
              <div class="message-text">${this.formatMessage(msg.text)}</div>
              <div class="message-time">${time}</div>
            </div>
          </div>
        `;
      })
      .join("");

    this.scrollToBottom();
  }

  formatMessage(text) {
    // 간단한 마크다운 스타일 포맷팅
    return text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  scrollToBottom() {
    const chatMessages = document.getElementById("chatMessages");
    if (chatMessages) {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    }
  }

  clearChat() {
    if (confirm("대화 내역을 모두 삭제하시겠습니까?")) {
      this.messages = [];
      localStorage.removeItem("worldTripAIChat");
      this.renderMessages();
      // 환영 메시지 다시 추가
      this.addMessage("bot", `대화가 초기화되었습니다! 다시 질문해주세요. 🌍`);
    }
  }
}

// Initialize Board and AI Consultation
let boardManager;
let aiConsultant;

document.addEventListener("DOMContentLoaded", () => {
  // 게시판 초기화
  if (document.getElementById("board")) {
    boardManager = new BoardManager();
  }

  // AI 상담 초기화
  if (document.getElementById("ai-consultation")) {
    aiConsultant = new AIConsultant();
    // 초기 환영 메시지가 없으면 추가
    if (aiConsultant.messages.length === 0) {
      aiConsultant.addMessage(
        "bot",
        `안녕하세요! AI 여행 상담사입니다. 🌍\n어떤 여행에 대해 궁금하신가요? 여행지 추천, 여행 계획, 숙소 정보 등 무엇이든 물어보세요!`
      );
    }
  }
});