/****** LOGIN ******/
const authMenu = document.getElementById("authMenu");
const navMenu = document.getElementById("navMenu");
const navToggle = document.getElementById("navToggle");

let isLoggedIn = localStorage.getItem("isLoggedIn") === "true";

// Update navbar sesuai status login
function updateNavbar() {
  if (isLoggedIn) {
    authMenu.innerHTML = `
      <div class="nav-account" id="accountIcon">
        <img src="assets/images/img/accountpic.png" alt="Avatar">
        
        <ul class="dropdown">
          <li><a href="#">Akun Saya</a></li>
          <li><a href="#">Kelas Saya</a></li>
          <li><a href="#">Pesanan Saya</a></li>
          <li><a href="#" id="logoutBtn">Logout</a></li>
        </ul>
      </div>
    `;

    const accountIcon = document.getElementById("accountIcon");
    accountIcon.addEventListener("click", () => {
      accountIcon.classList.toggle("active");
    });

    document.getElementById("logoutBtn").addEventListener("click", () => {
      isLoggedIn = false;
      localStorage.setItem("isLoggedIn", "false");
      updateNavbar();
      alert("Anda berhasil logout!");
    });
  } else {
    authMenu.innerHTML = `<a href="login/login.html">Login</a>`;
  }
}

updateNavbar();

/****** TOGGLE MENU NAV HAMBURGER ******/
navToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

let header = document.getElementById("myDIV");
if (header) {
  let btns = header.getElementsByClassName("btn");
  let products = document.getElementsByClassName("course-card");
  for (let i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
      let filter = this.getAttribute("data-filter");
      for (let j = 0; j < products.length; j++) {
        if (filter === "all") {
          products[j].style.display = "block";
        } else {
          if (products[j].classList.contains("kategori-" + filter)) {
            products[j].style.display = "block";
          } else {
            products[j].style.display = "none";
          }
        }
      }

      let current = document.querySelector(".btn.active");
      if (current) current.classList.remove("active");
      this.classList.add("active");
    });
  }
}

/****** TOMBOL SCROLL ******/
window.addEventListener("scroll", function () {
  const btn = document.getElementById("scrollTopBtn");
  if (window.scrollY > 120) {
    btn.classList.add("show");
  } else {
    btn.classList.remove("show");
  }
});

// Scroll smooth ke atas pada klik
document.getElementById("scrollTopBtn").onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

/****** NEWSLETTER ******/
const newsletterForm = document.getElementById("newsletterForm");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("msg").innerText =
      "Selamat! Kamu menjadi pelanggan kami!";
    document.getElementById("msg").style.color = "lightgreen";
  });
}

/****** PRODUK LIST ******/
const products = [
  {
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
    img: "assets/images/products/products1.jpg",
    instructor: {
      avatar: "assets/images/img/avatar1.png",
      name: "Jenna Ortega",
      role: "Senior Accountant di Gojek",
    },
    rating: 3.5,
    reviews: 86,
    price: "Rp 100K",
    url: "detail_produk.html",
    category: "pemasaran",
    duration: "kurang-4",
  },
  {
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
    img: "assets/images/products/products2.jpg",
    instructor: {
      avatar: "assets/images/img/avatar2.png",
      name: "Jenna Ortega",
      role: "Senior Accountant di Gojek",
    },
    rating: 3.5,
    reviews: 86,
    price: "Rp 100K",
    url: "detail_produk.html",
    category: "pemasaran",
    duration: "kurang-4",
  },
  {
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
    img: "assets/images/products/products3.jpg",
    instructor: {
      avatar: "assets/images/img/avatar3.png",
      name: "Jenna Ortega",
      role: "Senior Accountant di Gojek",
    },
    rating: 3.5,
    reviews: 86,
    price: "Rp 200K",
    url: "detail_produk.html",
    category: "digital",
    duration: "4-8",
  },
  {
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
    img: "assets/images/products/products4.jpg",
    instructor: {
      avatar: "assets/images/img/avatar4.png",
      name: "Jenna Ortega",
      role: "Senior Accountant di Gojek",
    },
    rating: 3.5,
    reviews: 86,
    price: "Rp 200K",
    url: "detail_produk.html",
    category: "digital",
    duration: "4-8",
  },
  {
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
    img: "assets/images/products/products5.jpg",
    instructor: {
      avatar: "assets/images/img/avatar5.png",
      name: "Jenna Ortega",
      role: "Senior Accountant di Gojek",
    },
    rating: 3.5,
    reviews: 86,
    price: "Rp 200K",
    url: "detail_produk.html",
    category: "pengembangan",
    duration: "lebih-8",
  },
  {
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
    img: "assets/images/products/products6.jpg",
    instructor: {
      avatar: "assets/images/img/avatar6.png",
      name: "Jenna Ortega",
      role: "Senior Accountant di Gojek",
    },
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
    url: "detail_produk.html",
    category: "pengembangan",
    duration: "lebih-8",
  },
  {
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
    img: "assets/images/products/products7.jpg",
    instructor: {
      avatar: "assets/images/img/avatar7.png",
      name: "Jenna Ortega",
      role: "Senior Accountant di Gojek",
    },
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
    url: "detail_produk.html",
    category: "bisnis",
    duration: "lebih-8",
  },
  {
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
    img: "assets/images/products/products8.jpg",
    instructor: {
      avatar: "assets/images/img/avatar8.png",
      name: "Jenna Ortega",
      role: "Senior Accountant di Gojek",
    },
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
    url: "detail_produk.html",
    category: "bisnis",
    duration: "lebih-8",
  },
  {
    title: "Big 4 Auditor Financial Analyst",
    desc: "Mulai transformasi dengan instruktur profesional, harga yang terjangkau, dan  kurikulum terbaik",
    img: "assets/images/products/products9.jpg",
    instructor: {
      avatar: "assets/images/img/avatar9.png",
      name: "Jenna Ortega",
      role: "Senior Accountant di Gojek",
    },
    rating: 3.5,
    reviews: 86,
    price: "Rp 300K",
    url: "detail_produk.html",
    category: "bisnis",
    duration: "lebih-8",
  },

  // Produk lain...
];

function renderProductCard(product) {
  return `
    <div class="product-card" data-url="${product.url}">
      <img src="${product.img}" alt="${product.title}">
      <div class="product-info">
        <h3>${product.title}</h3>
        <p class="desc">${product.desc}</p>
        <div class="instructor-row">
          <img src="${product.instructor.avatar}" class="avatar" alt="${product.instructor.name}">
          <div>
            <span class="name">${product.instructor.name}</span>
            </br>
            <span class="role">${product.instructor.role}</span>
          </div>
        </div>
        <div class="footer-row">
          <div class="stars">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-regular fa-star"></i>
            <span>${product.rating} (${product.reviews})</span>
          </div>
          <div class="price">
            <span>${product.price}</span>
          </div>
        </div>
      </div>
    </div>
  `;
}

// Klik card untuk pindah
document.addEventListener("click", function (e) {
  const card = e.target.closest(".product-card");
  if (card) {
    const url = card.getAttribute("data-url");
    if (url) window.location.href = url;
  }
});

/****** FILTER PRODUK INDEX ******/
const productGrid = document.getElementById("productGrid");
function renderFilteredProducts(category = "all") {
  let filtered =
    category === "all"
      ? products
      : products.filter((p) => p.category === category);
  productGrid.innerHTML = filtered.map(renderProductCard).join("");
  document.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", function () {
      const url = this.getAttribute("data-url");
      if (url) window.location.href = url;
    });
  });
}
renderFilteredProducts();

const menuItems = document.querySelectorAll(".menu-item");
menuItems.forEach((item) => {
  item.addEventListener("click", function () {
    menuItems.forEach((mi) => mi.classList.remove("active"));
    this.classList.add("active");
    const category = this.getAttribute("data-category");
    renderFilteredProducts(category);
  });
});

/****** TOMBOL TUTUP/BUKA FILTER ******/
document.querySelectorAll(".filter-box-toggle").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const filterBox = btn.closest(".filter-box");
    filterBox.classList.toggle("closed");
    const icon = btn.querySelector("i");
    icon.classList.toggle("fa-chevron-up");
    icon.classList.toggle("fa-chevron-down");
  });
});

/******  FILTER URUTAN Produk.html ******/
// Daftar categories
const categoryMap = {
  "bidang-pemasaran": "pemasaran",
  "bidang-digital": "digital",
  "bidang-pengembangan": "pengembangan",
  "bidang-bisnis": "bisnis",
};

renderProducts(products);

//event listener ke semua checkbox
document
  .querySelectorAll('.filter-checkbox-group input[type="checkbox"]')
  .forEach((cb) => {
    cb.addEventListener("change", handleFilterChange);
  });

function handleFilterChange() {
  // Ambil kategori yang terpilih dari checkbox
  const checkedCategories = [];
  for (const [checkboxId, category] of Object.entries(categoryMap)) {
    const cb = document.getElementById(checkboxId);
    if (cb && cb.checked) {
      checkedCategories.push(category);
    }
  }
  //
  if (checkedCategories.length === 0) {
    renderProducts(products);
  } else {
    // Filter produk berdasarkan kategori terpilih
    const filtered = products.filter((prod) =>
      checkedCategories.includes(prod.category)
    );
    renderProducts(filtered);
  }
}

// Fungsi render produk ke dalam grid
function renderProducts(productList) {
  if (productList.length === 0) {
    productGrid.innerHTML =
      "<div style='padding:2rem;color:#666;text-align:center'>Tidak ada produk ditemukan.</div>";
    return;
  }
  productGrid.innerHTML = productList
    .map((product) => renderProductCard(product))
    .join("");
}
const resetBtn = document.querySelector(".filter-reset");
if (resetBtn) {
  resetBtn.addEventListener("click", function () {
    // Uncheck semua checkbox di filter
    document
      .querySelectorAll('.filter-checkbox-group input[type="checkbox"]')
      .forEach((cb) => {
        cb.checked = false;
      });
    // Uncheck semua radio durasi
    document
      .querySelectorAll('.filter-radio-group input[type="radio"]')
      .forEach((r) => (r.checked = false));
    // Reapply filter and reset pagination
    handleFilterChange();
  });
}

/****** PAGINATION 1******/
const itemsPerPage = 6;
let currentPage = 1;
let filteredProducts = [...products]; // selalu pegang hasil filter terakhir

function renderPagination(totalProducts, currentPage) {
  const pageBar = document.getElementById("paginationBar");
  if (!pageBar) return;

  const pageCount = Math.ceil(totalProducts / itemsPerPage);

  // Sembunyikan pagination jika produk <= itemsPerPage
  if (totalProducts <= itemsPerPage || pageCount === 1) {
    pageBar.innerHTML = "";
    return;
  }

  let html = "";
  // Tombol prev
  html += `<button class="page-btn" ${
    currentPage === 1 ? "disabled" : ""
  } data-page="${currentPage - 1}">
    <i class="fa-solid fa-chevron-left"></i>
  </button>`;
  // Page numbers
  for (let i = 1; i <= pageCount; i++) {
    html += `<button class="page-number${
      i === currentPage ? " active" : ""
    }" data-page="${i}">${i}</button>`;
  }
  // Tombol next
  html += `<button class="page-btn" ${
    currentPage === pageCount ? "disabled" : ""
  } data-page="${currentPage + 1}">
    <i class="fa-solid fa-chevron-right"></i>
  </button>`;

  pageBar.innerHTML = html;

  // Event listen untuk navigasi halaman
  pageBar.querySelectorAll("button[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const page = parseInt(btn.getAttribute("data-page"));
      if (
        !isNaN(page) &&
        page >= 1 &&
        page <= pageCount &&
        page !== currentPage
      ) {
        gotoPage(page);
      }
    });
  });
}
/****** PAGINATION RENDER PRODUK******/
function gotoPage(page) {
  currentPage = page;
  const startIdx = (currentPage - 1) * itemsPerPage;
  const show = filteredProducts.slice(startIdx, startIdx + itemsPerPage);
  renderProducts(show); // Fungsi ini sesuai milikmu untuk tampilkan produk

  const pageBar = document.getElementById("paginationBar");
  if (pageBar) {
    renderPagination(filteredProducts.length, currentPage);
  }
}

// Panggil ini setelah filter berubah atau reset!
handleFilterChange();

/****** FILTER DURASI ******/
function getFilteredProducts() {
  // Ambil semua kategori yang dicentang (checkbox)
  const checkedCat = Array.from(
    document.querySelectorAll(
      ".filter-checkbox-group input[type=checkbox]:checked"
    )
  ).map((cb) => cb.value.toLowerCase());

  // Ambil filter durasi yang dipilih (radio)
  const durasiChecked = document.querySelector(
    ".filter-radio-group input[type=radio]:checked"
  );
  const durasiVal = durasiChecked ? durasiChecked.value : null;

  // Filtering produk berdasarkan filter aktif
  let filtered = products.filter((prod) => {
    // Filter kategori, cek jika ada minimal satu kategori tercentang
    const matchCat =
      checkedCat.length === 0 || checkedCat.includes(prod.category);

    // Filter durasi, cek jika ada salah satu radio terpilih
    const matchDurasi = !durasiVal || prod.duration === durasiVal;

    // AND: produk harus lolos semua filter aktif
    return matchCat && matchDurasi;
  });

  return filtered;
}

// Pastikan fungsi di atas dipanggil di dalam handleFilterChange
function handleFilterChange() {
  filteredProducts = getFilteredProducts();
  gotoPage(1); // render ke halaman 1
}

// EVENT LISTENER
document
  .querySelectorAll(".filter-radio-group input[type=radio]")
  // reset handled by single reset button handler above
  .forEach((radio) => (radio.checked = false));
filteredProducts = products.slice();
gotoPage(1); // tampilkan semua produk setelah reset

/****** FILTER URUTKAN FUNGSI ******/
/****** DROPDOWN URUTKAN AKTIF DAN SORTING ******/
const dropdownUrutan = document.querySelector(".dropdown-urutan");
const urutanSelect = document.querySelector(".urutan-select");
const urutanButtons = document.querySelectorAll(".urutan-list button");

if (dropdownUrutan && urutanSelect) {
  // Toggle buka/tutup
  urutanSelect.addEventListener("click", (e) => {
    e.stopPropagation();
    dropdownUrutan.classList.toggle("open");
  });

  // Tutup dropdown saat klik di luar
  document.addEventListener("click", (e) => {
    if (!dropdownUrutan.contains(e.target)) {
      dropdownUrutan.classList.remove("open");
    }
  });
}

// Fungsi sortir
function sortProducts(sortType) {
  const parsePrice = (priceStr) =>
    parseInt(priceStr.replace(/[^\d]/g, ""), 10) || 0;

  switch (sortType) {
    case "Harga Terendah":
      filteredProducts.sort(
        (a, b) => parsePrice(a.price) - parsePrice(b.price)
      );
      break;
    case "Harga Tertinggi":
      filteredProducts.sort(
        (a, b) => parsePrice(b.price) - parsePrice(a.price)
      );
      break;
    case "A-Z":
      filteredProducts.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "Z-A":
      filteredProducts.sort((a, b) => b.title.localeCompare(a.title));
      break;
    case "Rating Tertinggi":
      filteredProducts.sort((a, b) => b.rating - a.rating);
      break;
    case "Rating Terendah":
      filteredProducts.sort((a, b) => a.rating - b.rating);
      break;
  }

  gotoPage(1);
}

// Event klik opsi dropdown
urutanButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const sortType = btn.getAttribute("data-sort");
    document.querySelector(".urutan-label").textContent = sortType;
    dropdownUrutan.classList.remove("open");
    sortProducts(sortType);
  });
});

/***** SEARCH */
/****** FITUR SEARCHING PRODUK ******/
const searchInput = document.querySelector(".search-input");
const searchBtn = document.querySelector(".search-btn");

if (searchInput && searchBtn) {
  // Klik tombol cari
  searchBtn.addEventListener("click", (e) => {
    e.preventDefault();
    handleSearch();
  });

  // Enter di input juga bisa memicu pencarian
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSearch();
    }
  });
}

function handleSearch() {
  const keyword = searchInput.value.trim().toLowerCase();

  // Ambil produk yang sudah difilter bidang + durasi
  let hasilFilter = getFilteredProducts();

  // Jika keyword kosong, tampilkan filter biasa
  if (keyword === "") {
    filteredProducts = hasilFilter;
    gotoPage(1);
    return;
  }

  // Filter berdasarkan judul atau deskripsi
  const hasilSearch = hasilFilter.filter(
    (p) =>
      p.title.toLowerCase().includes(keyword) ||
      p.desc.toLowerCase().includes(keyword)
  );

  filteredProducts = hasilSearch;
  gotoPage(1);
}
