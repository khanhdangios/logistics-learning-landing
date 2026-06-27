const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach((item) => {
  const trigger = item.querySelector(".accordion-trigger");
  trigger.addEventListener("click", () => {
    const isOpen = item.classList.contains("is-open");

    accordionItems.forEach((entry) => entry.classList.remove("is-open"));

    if (!isOpen) {
      item.classList.add("is-open");
    }
  });
});

const searchInput = document.getElementById("glossary-search");
const glossaryCards = document.querySelectorAll(".term-card");
const glossaryGroups = document.querySelectorAll(".glossary-group");
const groupFilterChips = document.querySelectorAll("[data-filter]");
const levelFilterChips = document.querySelectorAll("[data-level-filter]");
const flashcards = document.querySelectorAll(".flashcard");
const quizSubmitButton = document.getElementById("quiz-submit");
const quizRefreshButton = document.getElementById("quiz-refresh");
const quizResetButton = document.getElementById("quiz-reset");
const quizResult = document.getElementById("quiz-result");
const quizQuestions = document.getElementById("quiz-questions");
const quizSetLabel = document.getElementById("quiz-set-label");
const sectionToggles = document.querySelectorAll(".section-toggle");
let activeGroupFilter = "all";
let activeLevelFilter = "all";
const quizQuestionsPerSet = 12;
let currentQuizSet = [];

const quizBank = [
  {
    id: "q1",
    question: "ETD là gì?",
    options: ["Ngày dự kiến khởi hành", "Ngày giao cuối cùng", "Hạn nộp SI"],
    answer: 0,
  },
  {
    id: "q2",
    question: "D/O thường dùng ở giai đoạn nào?",
    options: ["Đặt booking", "Nhận hàng đầu nhập", "Khai VGM"],
    answer: 1,
  },
  {
    id: "q3",
    question: "Với FOB, người bán thường lo đến đâu?",
    options: ["Đến tận kho người mua", "Đến khi hàng lên tàu tại cảng đi", "Chỉ lo làm invoice"],
    answer: 1,
  },
  {
    id: "q4",
    question: "Nếu quote thiếu local charges, rủi ro lớn nhất là gì?",
    options: ["Khách hiểu phạm vi giá sai", "Tàu chạy nhanh hơn", "ETD tự động đổi"],
    answer: 0,
  },
  {
    id: "q5",
    question: "AWB là chứng từ của loại hình nào?",
    options: ["Đường biển", "Hàng không", "Kho bãi"],
    answer: 1,
  },
  {
    id: "q6",
    question: "VGM liên quan trực tiếp đến việc gì?",
    options: ["Xác nhận trọng lượng container", "Tính thuế nhập khẩu", "Giao hàng last mile"],
    answer: 0,
  },
  {
    id: "q7",
    question: "Với DDP, điều nào đúng nhất?",
    options: ["Người mua lo toàn bộ", "Người bán gần như lo trọn gói đến nơi nhận", "Chỉ áp dụng cho hàng air"],
    answer: 1,
  },
  {
    id: "q8",
    question: "CFS thường gắn với loại hàng nào?",
    options: ["LCL", "FCL nguyên cont", "Chỉ hàng express"],
    answer: 0,
  },
  {
    id: "q9",
    question: "Khi khách hỏi 'all-in', bạn nên làm gì trước?",
    options: ["Trả lời có ngay cho nhanh", "Kiểm tra phạm vi chi phí đã bao gồm đến đâu", "Chỉ nhìn ocean freight"],
    answer: 1,
  },
  {
    id: "q10",
    question: "HS Code dùng để làm gì?",
    options: ["Xác định thuế và chính sách mặt hàng", "Xác nhận lịch tàu", "Đặt xe nội địa"],
    answer: 0,
  },
  {
    id: "q11",
    question: "Pre-alert thường có ích nhất ở giai đoạn nào?",
    options: ["Đầu nhận chuẩn bị thông quan và nhận hàng", "Đóng hàng vào container", "In invoice bán hàng"],
    answer: 0,
  },
  {
    id: "q12",
    question: "Điều gì là quan trọng nhất khi sales handoff cho ops?",
    options: ["Chỉ gửi tên khách", "Gửi đủ tuyến, hàng, incoterm, scope và deadline", "Chỉ gửi ảnh chat với khách"],
    answer: 1,
  },
  {
    id: "q13",
    question: "THC thường nằm trong nhóm chi phí nào?",
    options: ["Local charges", "Thuế nhập khẩu", "Bảo hiểm hàng hóa"],
    answer: 0,
  },
  {
    id: "q14",
    question: "Nomination nghĩa là gì?",
    options: ["Khách chỉ định sẵn đơn vị logistics", "Hàng bị dời chuyến", "Lấy hàng tại kho"],
    answer: 0,
  },
  {
    id: "q15",
    question: "Lead time là gì?",
    options: ["Thời gian tàu cập bến", "Tổng thời gian xử lý đến khi giao hàng", "Thời gian đóng cont"],
    answer: 1,
  },
  {
    id: "q16",
    question: "HBL khác MBL ở điểm nào?",
    options: ["HBL do forwarder phát hành, MBL do carrier phát hành", "HBL chỉ dùng cho air", "MBL là phí local"],
    answer: 0,
  },
  {
    id: "q17",
    question: "Demurrage phát sinh khi nào?",
    options: ["Container nằm tại cảng quá free time", "Xe giao hàng chạy sai tuyến", "Booking bị hủy"],
    answer: 0,
  },
  {
    id: "q18",
    question: "Cut-off SI là gì?",
    options: ["Hạn cuối gửi thông tin phát hành vận đơn", "Ngày hàng đến cảng đích", "Thời gian giao hàng last mile"],
    answer: 0,
  },
];

const shuffleArray = (items) => {
  const cloned = [...items];
  for (let i = cloned.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [cloned[i], cloned[j]] = [cloned[j], cloned[i]];
  }
  return cloned;
};

const renderQuizSet = () => {
  if (!quizQuestions) {
    return;
  }

  currentQuizSet = shuffleArray(quizBank).slice(0, quizQuestionsPerSet);
  quizQuestions.innerHTML = currentQuizSet
    .map(
      (item, index) => `
        <article class="quiz-card">
          <h3>${index + 1}. ${item.question}</h3>
          ${item.options
            .map(
              (option, optionIndex) => `
                <label>
                  <input type="radio" name="${item.id}" value="${optionIndex}" />
                  ${option}
                </label>
              `
            )
            .join("")}
        </article>
      `
    )
    .join("");

  if (quizSetLabel) {
    quizSetLabel.textContent = `Bộ câu hỏi hiện tại: ${currentQuizSet.length} câu trong ngân hàng ${quizBank.length} câu.`;
  }

  if (quizResult) {
    quizResult.textContent = "Chọn đáp án rồi bấm chấm điểm.";
  }
};

const updateGlossary = () => {
  const query = searchInput ? searchInput.value.trim().toLowerCase() : "";

  glossaryCards.forEach((card) => {
    const searchableText = `${card.dataset.term} ${card.textContent}`.toLowerCase();
    const groups = (card.dataset.group || "").split(" ");
    const level = card.dataset.level || "";
    const matchesQuery = searchableText.includes(query);
    const matchesGroup = activeGroupFilter === "all" || groups.includes(activeGroupFilter);
    const matchesLevel = activeLevelFilter === "all" || level === activeLevelFilter;
    card.classList.toggle("is-hidden", !(matchesQuery && matchesGroup && matchesLevel));
  });

  glossaryGroups.forEach((group) => {
    const visibleCards = group.querySelector(".term-card:not(.is-hidden)");
    group.classList.toggle("is-hidden", !visibleCards);
  });
};

if (searchInput) {
  searchInput.addEventListener("input", updateGlossary);
}

groupFilterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    activeGroupFilter = chip.dataset.filter;
    groupFilterChips.forEach((entry) => entry.classList.remove("is-active"));
    chip.classList.add("is-active");
    updateGlossary();
  });
});

levelFilterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    activeLevelFilter = chip.dataset.levelFilter;
    levelFilterChips.forEach((entry) => entry.classList.remove("is-active"));
    chip.classList.add("is-active");
    updateGlossary();
  });
});

updateGlossary();

flashcards.forEach((card) => {
  card.addEventListener("click", () => {
    card.classList.toggle("is-flipped");
  });
});

if (quizSubmitButton && quizResult) {
  quizSubmitButton.addEventListener("click", () => {
    let score = 0;
    const total = currentQuizSet.length;

    currentQuizSet.forEach((item) => {
      const checked = document.querySelector(`input[name="${item.id}"]:checked`);
      if (checked && Number(checked.value) === item.answer) {
        score += 1;
      }
    });

    quizResult.textContent = `Bạn đúng ${score}/${total} câu. ${
      score === total
        ? "Rất ổn, bạn đã nắm phần nền tảng khá chắc."
        : score >= 2
          ? "Bạn đang đi đúng hướng, nên ôn lại phần chưa chắc."
          : "Nên đọc lại flow, Incoterms và chứng từ rồi làm lại quiz."
    }`;
  });
}

if (quizResetButton && quizResult) {
  quizResetButton.addEventListener("click", () => {
    document.querySelectorAll('#quiz-form input[type="radio"]').forEach((input) => {
      input.checked = false;
    });
    quizResult.textContent = "Chọn đáp án rồi bấm chấm điểm.";
  });
}

if (quizRefreshButton) {
  quizRefreshButton.addEventListener("click", () => {
    renderQuizSet();
  });
}

renderQuizSet();

sectionToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const sectionId = toggle.dataset.toggleSection;
    const body = document.getElementById(sectionId);
    const isOpen = toggle.classList.contains("is-open");

    toggle.classList.toggle("is-open", !isOpen);
    toggle.setAttribute("aria-expanded", String(!isOpen));

    if (body) {
      body.classList.toggle("is-open", !isOpen);
    }
  });
});
