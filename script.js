
document.addEventListener("DOMContentLoaded", function () {

    const currentPage = window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".nav-links a").forEach(function (link) {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });

    const bookSearch = document.getElementById("bookSearch");
    const categoryFilter = document.getElementById("categoryFilter");
    const bookGrid = document.getElementById("bookGrid");
    const bookCount = document.getElementById("bookCount");
    const noBooksMessage = document.getElementById("noBooksMessage");

    if (bookSearch && categoryFilter && bookGrid) {

        const bookCards = Array.from(bookGrid.querySelectorAll(".book-card"));

        function filterBooks() {
            const searchValue = bookSearch.value.toLowerCase().trim();
            const selectedCategory = categoryFilter.value;

            let visibleBooks = 0;

            bookCards.forEach(function (card) {
                const title = card.querySelector("h3").textContent.toLowerCase();
                const author = card.querySelector(".book-info > p").textContent.toLowerCase();
                const category = card.dataset.category;

                const matchesSearch =
                    title.includes(searchValue) ||
                    author.includes(searchValue);

                const matchesCategory =
                    selectedCategory === "all" ||
                    category === selectedCategory;

                if (matchesSearch && matchesCategory) {
                    card.hidden = false;
                    visibleBooks++;
                } else {
                    card.hidden = true;
                }
            });

            if (bookCount) {
                bookCount.textContent = "Showing " + visibleBooks + " sample books";
            }

            if (noBooksMessage) {
                noBooksMessage.hidden = visibleBooks !== 0;
            }
        }

        bookSearch.addEventListener("input", filterBooks);
        categoryFilter.addEventListener("change", filterBooks);

        filterBooks();
    }

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm && formMessage) {

        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            if (!contactForm.checkValidity()) {
                contactForm.reportValidity();
                return;
            }

            const fullName = document.getElementById("fullName").value.trim();

            if (!fullName) {
                formMessage.textContent = "Please enter your full name.";
                return;
            }

            formMessage.textContent =
                "Thank you, " + fullName +
                "! Your demo message has been received. This form is not yet connected to an email service.";

            contactForm.reset();
        });
    }

});
