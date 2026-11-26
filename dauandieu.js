// ==========================================
// 1. DỮ LIỆU THƯ VIỆN KỈ NIỆM
// ==========================================

const GALLERY_DATA = {
  "10t1": {
    events: [
      {
        title: "Ngày khai giảng",
        classtitle: "ev-title",
        meta: "Lễ khai giảng · 05/09/2026",
        photos: [
          {
            src: "../assets/Mau1.jpg",
            caption: "Chú thích",
            photoClass: "photo-item--1",
          },
          {
            src: "../assets/Mau1.jpg",
            caption: "Chú thích",
            photoClass: "photo-item--2",
          },
          {
            src: "../assets/Mau1.jpg",
            caption: "Chú thích",
            photoClass: "photo-item--3",
          },

          {
            src: "../assets/Mau1.jpg",
            caption: "Chú thích",
            photoClass: "photo-item--4",
          },
          {
            src: "../assets/Mau1.jpg",
            caption: "Chú thích",
            photoClass: "photo-item--5",
          },
          {
            src: "../assets/Mau1.jpg",
            caption: "Chú thích",
            photoClass: "photo-item--5",
          },
        ],
      },
      {
        title: "Hội trại xuân ",
        classtitle: "ev-title",
        meta: "Hội trại · 2023–2024",
        photos: [
          {
            src: "../assets/Mau1.jpg",
            caption: "Chú thích",
            photoClass: "photo-item--1",
          },
          {
            src: "../assets/Mau1.jpg",
            caption: "Chú thích",
            photoClass: "photo-item--2",
          },
          {
            src: "../assets/Mau1.jpg",
            caption: "Chú thích",
            photoClass: "photo-item--3",
          },

          {
            src: "../assets/Mau1.jpg",
            caption: "Chú thích",
            photoClass: "photo-item--4",
          },
          {
            src: "../assets/Mau1.jpg",
            caption: "Chú thích",
            photoClass: "photo-item--5",
          },
        ],
      },
      {
        title: "Mùa kèn hồng",
        classtitle: "ev-title",
        meta: "Dã ngoại sân trường · 2024·2025",
        photos: [{ src: "../assets/Hinh1.jpg", caption: "Chú thích" }],
      },
      {
        title: "Chưa phân loại",
        classtitle: "ev-title",
        meta: "Đang cập nhật · 2024–2025",
        photos: [{ src: "../assets/.jpg", caption: "Chú thích" }],
      },
    ],
  },

  toan: {
    events: [
      {
        title: "Sinh hoạt chuyên môn",
        classtitle: "ev-title",
        meta: "Chuyên đề hình học 2024–2025 ",
        photos: [
          {
            src: "../assets/Hinh1.jpg",
            caption: "Sinh hoạt tổ Toán 2024–2025",
          },
          {
            src: "../assets/Hinh2.jpg",
            caption: "Trao đổi chuyên đề 2024–2025",
          },
          {
            src: "../assets/Mau1.jpg",
            caption: "Khoảnh khắc đáng nhớ 2024–2025",
          },
        ],
      },
      {
        title: "Ngày hội toán học",
        classtitle: "ev-title",
        meta: "Kỉ niệm tổ Toán · Ngoại khóa",
        photos: [
          { src: "../assets/Hinh1.jpg", caption: "Hoạt động ngoại khóa" },
          { src: "../assets/Hinh2.jpg", caption: "Đội thi tổ Toán" },
        ],
      },
      {
        title: "Ngày nhà giáo",
        classtitle: "ev-title",
        meta: "Kỉ niệm tổ Toán · Ngoại khóa",
        photos: [
          { src: "../assets/Hinh1.jpg", caption: "Hoạt động ngoại khóa" },
          { src: "../assets/Hinh2.jpg", caption: "Đội thi tổ Toán" },
        ],
      },
      {
        title: "Hội thảo",
        classtitle: "ev-title",
        meta: "Kỉ niệm tổ Toán · Ngoại khóa",
        photos: [
          { src: "../assets/Hinh1.jpg", caption: "Hoạt động ngoại khóa" },
          { src: "../assets/Hinh2.jpg", caption: "Đội thi tổ Toán" },
        ],
      },
    ],
  },
};

// ==========================================
// 2. KHỞI TẠO TRẠNG THÁI
// ==========================================

let currentGroup = "10t1";
let currentEventIdx = 0;

// ==========================================
// 3. LẤY CÁC PHẦN TỬ HTML
// ==========================================

const cardsContainer = document.querySelector(".cards-container");
const memoryStage = document.getElementById("memoryStage");
const showcaseTitle = document.getElementById("showcaseTitle");
const showcaseMeta = document.getElementById("showcaseMeta");
const memoryPhotos = document.getElementById("memoryPhotos");
const timelineList = document.getElementById("timelineList");

// ==========================================
// 4. HIỆU ỨNG CHUYỂN NỘI DUNG
// ==========================================

function animateStage() {
  if (!memoryStage) return;

  memoryStage.classList.remove("is-switching");

  void memoryStage.offsetWidth;

  memoryStage.classList.add("is-switching");
}

// ==========================================
// 5. HIỂN THỊ THƯ VIỆN KỈ NIỆM
// ==========================================

function renderShowcase() {
  const groupObj = GALLERY_DATA[currentGroup];

  if (!groupObj) return;

  const eventItem = groupObj.events[currentEventIdx];

  if (!eventItem) return;

  // Cập nhật trạng thái nút Khám phá

  document
    .querySelectorAll(".cards-container button[data-group]")
    .forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.group === currentGroup);
    });

  // Cập nhật tiêu đề và thông tin

  if (showcaseTitle) {
    showcaseTitle.textContent = eventItem.title;
    const extraClass = eventItem.titleClass || eventItem.classtitle || "";
    showcaseTitle.className = `showcase-title ${extraClass}`.trim();
  }

  if (showcaseMeta) {
    showcaseMeta.textContent = eventItem.meta;
  }

  // Hiển thị ảnh

  if (memoryPhotos) {
    memoryPhotos.innerHTML = eventItem.photos
      .map(
        (photo) => `
        <article class="memory-card">
          <div class="memory-frame">
            <img
              src="${photo.src}"
              alt="${photo.caption}"
            />
          </div>
          <p class="memory-title">${photo.caption}</p>
        </article>
      `,
      )
      .join("");
  }
  // Hiển thị danh sách sự kiện

  if (timelineList) {
    timelineList.innerHTML = groupObj.events
      .map(
        (ev, idx) => `
        <li>

          <button
            type="button"
            class="timeline-btn ${idx === currentEventIdx ? "is-active" : ""}"
            data-idx="${idx}"
          >
            ${ev.title}
          </button>

        </li>
      `,
      )
      .join("");
  }
}

// ==========================================
// 6. CHUYỂN NHÓM KỈ NIỆM
// ==========================================

function selectGroup(groupName) {
  // Kiểm tra nhóm có tồn tại không

  if (!GALLERY_DATA[groupName]) {
    console.error("Không tìm thấy nhóm:", groupName);
    return;
  }

  currentGroup = groupName;

  // Luôn bắt đầu từ sự kiện đầu tiên

  currentEventIdx = 0;

  animateStage();

  renderShowcase();

  console.log("Nhóm hiện tại:", currentGroup);
}

// ==========================================
// 7. XỬ LÝ CLICK NÚT KHÁM PHÁ
// ==========================================

if (cardsContainer) {
  cardsContainer.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-group]");

    if (!button || !cardsContainer.contains(button)) return;

    const groupName = button.dataset.group;

    selectGroup(groupName);
  });
}

// ==========================================
// 8. XỬ LÝ CLICK SỰ KIỆN TRONG TIMELINE
// ==========================================

if (timelineList) {
  timelineList.addEventListener("click", (event) => {
    const button = event.target.closest(".timeline-btn");

    if (!button || !timelineList.contains(button)) return;

    const eventIdx = Number(button.dataset.idx);

    if (
      !Number.isInteger(eventIdx) ||
      eventIdx < 0 ||
      eventIdx >= GALLERY_DATA[currentGroup].events.length
    ) {
      return;
    }

    currentEventIdx = eventIdx;

    animateStage();

    renderShowcase();
  });
}

// ==========================================
// 9. KHỞI CHẠY TRANG WEB
// ==========================================

// Mặc định hiển thị kỉ niệm lớp 10T1

renderShowcase();
