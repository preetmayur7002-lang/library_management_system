// Book search, category filtering, borrowing demo and form interactions.
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("bookSearch");
  const categoryFilter = document.getElementById("categoryFilter");
  const bookCards = [...document.querySelectorAll(".book-col")];
  const resultsCount = document.getElementById("resultsCount");
  const noResults = document.getElementById("noResults");

  function filterBooks() {
    const query = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    let visible = 0;

    bookCards.forEach(card => {
      const matchesText = card.dataset.title.includes(query) || card.dataset.author.includes(query);
      const matchesCategory = category === "all" || card.dataset.category === category;
      const show = matchesText && matchesCategory;
      card.classList.toggle("d-none", !show);
      if (show) visible++;
    });

    resultsCount.textContent = `Showing ${visible} ${visible === 1 ? "book" : "books"}`;
    noResults.classList.toggle("d-none", visible !== 0);
  }

  searchInput.addEventListener("input", filterBooks);
  categoryFilter.addEventListener("change", filterBooks);

  document.querySelectorAll("[data-pick]").forEach(link => {
    link.addEventListener("click", () => {
      categoryFilter.value = link.dataset.pick;
      filterBooks();
    });
  });

  // Demo only: stores borrow requests in this browser using localStorage.
  const toastElement = document.getElementById("borrowToast");
  const toast = bootstrap.Toast.getOrCreateInstance(toastElement);
  document.querySelectorAll(".borrow-btn").forEach(button => {
    button.addEventListener("click", () => {
      const bookName = button.dataset.book;
      const requests = JSON.parse(localStorage.getItem("libraryBorrowRequests") || "[]");
      requests.push({ book: bookName, requestedAt: new Date().toISOString() });
      localStorage.setItem("libraryBorrowRequests", JSON.stringify(requests));
      document.getElementById("toastText").textContent = `Request saved for "${bookName}". Visit the library desk to confirm.`;
      toast.show();
    });
  });

  document.getElementById("contactForm").addEventListener("submit", event => {
    event.preventDefault();
    document.getElementById("formMessage").textContent =
      "Thanks! This demo form is working locally. Connect a backend to receive messages.";
    event.target.reset();
  });

  document.getElementById("loginForm").addEventListener("submit", event => {
    event.preventDefault();
    document.getElementById("loginMessage").textContent =
      "This is a front-end demo. Add a secure backend to authenticate student accounts.";
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  // Close the mobile navigation after a navigation link is selected.
  document.querySelectorAll("#mainNav .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const menu = document.getElementById("mainNav");
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("ThemeIcon");
    const themeLabel = document.getElementById("themeLabel");

    if (!themeToggle || !themeIcon || !themeLabel) {
        console.log("Theme button or elements not found!");
        return;
    }

    // Load saved theme
    const savedTheme = localStorage.getItem("libraryTheme");

    if (savedTheme === "light") {
        document.body.classList.add("light-theme");
    }

    updateTheme();

    function updateTheme() {
        if (document.body.classList.contains("light-theme")) {
            themeIcon.innerHTML = "🌙";
            themeLabel.innerHTML = "Dark Mode";
        } else {
            themeIcon.innerHTML = "☀️";
            themeLabel.innerHTML = "Light Mode";
        }
    }

    themeToggle.addEventListener("click", function () {

        document.body.classList.toggle("light-theme");

        const currentTheme = document.body.classList.contains("light-theme")
            ? "light"
            : "dark";

        localStorage.setItem("libraryTheme", currentTheme);

        updateTheme();

    });

});


// Mobile navigation active link
document.querySelectorAll(".mobile-nav-link[href]").forEach(link => {

    link.addEventListener("click", function () {

        document.querySelectorAll(".mobile-nav-link")
            .forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});




