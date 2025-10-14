// Sample book data (all images are .jpg or .png in the local /images/ folder)
const books = [
    { id: 1, title: "Harry Potter and the Philosopher's Stone", author: "J.K. Rowling", category: "fiction", description: "Harry starts Hogwarts and protects the Stone from Voldemort.", rating: "★★★★☆", image: "images/harrypotter.jpg" },
    { id: 2, title: "Science The Selfish Gene", author: "Richard Dawkins", category: "science", description: "Explains how genes control behavior.", rating: "★★★★★", image: "images/science1.jpg" },
    { id: 3, title: "The Wright Brothers", author: "David McCullough", category: "technology", description: "Story of brothers who invented airplane.", rating: "★★★★☆", image: "images/technology1.jpg" },
    { id: 4, title: "A Short History of the World", author: "H. G. Wells", category: "history", description: "Tells story of world’s history.", rating: "★★★★☆", image: "images/history1.jpg" },
    { id: 5, title: "Artificial Intelligence for Kids", author: "Dale Lane", category: "kids", description: "Teaches AI concepts simply for kids.", rating: "★★★★★", image: "images/kids1.jpg" },
    { id: 6, title: "Fortune", author: "Geoff Colvin, Shawn Tully", category: "magazines", description: "Explains how businesses and leaders succeed.", rating: "★★★★☆", image: "images/magazine1.jpg" },
    { id: 7, title: "Mystery Tales", author: "Sarah Johnson", category: "fiction", description: "Gripping tales of suspense.", rating: "★★★★☆", image: "images/mystery-tales.jpg" },
    { id: 8, title: "On the Origin of Species", author: "Charles Darwin", category: "science", description: "Explains how animals evolve naturally.", rating: "★★★★★", image: "images/science2.jpg" },
    { id: 9, title: "Steve Jobs", author: "Walter Isaacson", category: "technology", description: "Life story of Apple’s founder.", rating: "★★★★☆", image: "images/technology2.jpg" },
    { id: 10, title: "Guns, Germs, and Steel", author: "Jared Diamond", category: "history", description: "Explains why some societies advanced faster.", rating: "★★★★☆", image: "images/history2.jpg" },
    { id: 11, title: "Timelines of Everything", author: "DK Publishing", category: "kids", description: "Shows history events in timeline form.", rating: "★★★★★", image: "images/kids2.jpg" },
    { id: 12, title: "TIME", author: "Simon Shuster, Belinda Luscombe", category: "magazines", description: "Covers important global news and events.", rating: "★★★★☆", image: "images/magazine2.jpg" }
];

const booksPerPage = 6;
let currentPage = 1;
let currentCategory = "all";
let currentSort = "new";

const bookGrid = document.getElementById("book-grid");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const pageInfo = document.getElementById("page-info");

// Function to render books
function renderBooks() {
    if (!bookGrid) return; // safe-guard if the element is not present
    bookGrid.innerHTML = "";

    let filteredBooks = books.filter(book => currentCategory === "all" || book.category === currentCategory);

    // Sorting
    if (currentSort === "popular") {
        filteredBooks.sort((a, b) => b.rating.length - a.rating.length);
    } else if (currentSort === "a-z") {
        filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
    } else if (currentSort === "z-a") {
        filteredBooks.sort((a, b) => b.title.localeCompare(a.title));
    }

    // Pagination
    const start = (currentPage - 1) * booksPerPage;
    const end = start + booksPerPage;
    const paginatedBooks = filteredBooks.slice(start, end);

    paginatedBooks.forEach(book => {
        const bookCard = document.createElement("div");
        bookCard.classList.add("book-card");
        bookCard.innerHTML = `
            <img src="${book.image}" alt="${escapeHtml(book.title)}" onerror="this.onerror=null;this.src='images/placeholder.png'">
            <h3>${escapeHtml(book.title)}</h3>
            <p>Author: ${escapeHtml(book.author)}</p>
            <div class="rating">${book.rating}</div>
            <p>${escapeHtml(book.description)}</p>
            <button class="btn borrow-btn">Borrow Now</button>
            <button class="btn wishlist-btn">Add to Wishlist</button>
        `;
        bookGrid.appendChild(bookCard);
    });

    // Update pagination info
    const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
    pageInfo.textContent = totalPages ? `Page ${currentPage} of ${totalPages}` : `No books found`;
    if (prevBtn) prevBtn.disabled = currentPage === 1;
    if (nextBtn) nextBtn.disabled = currentPage === totalPages || totalPages === 0;
}

// Basic HTML-escape helper to avoid accidental HTML injection from titles/descriptions
function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

// Search functionality
const searchBtn = document.querySelector(".search-btn");
if (searchBtn) {
    searchBtn.addEventListener("click", () => {
        const searchInput = (document.getElementById("search-input") || { value: "" }).value.toLowerCase();
        if (searchInput) {
            const filteredBooks = books.filter(book =>
                book.title.toLowerCase().includes(searchInput) ||
                book.author.toLowerCase().includes(searchInput) ||
                book.category.toLowerCase().includes(searchInput)
            );

            bookGrid.innerHTML = "";
            filteredBooks.forEach(book => {
                const bookCard = document.createElement("div");
                bookCard.classList.add("book-card");
                bookCard.innerHTML = `
                    <img src="${book.image}" alt="${escapeHtml(book.title)}" onerror="this.onerror=null;this.src='images/placeholder.png'">
                    <h3>${escapeHtml(book.title)}</h3>
                    <p>Author: ${escapeHtml(book.author)}</p>
                    <div class="rating">${book.rating}</div>
                    <p>${escapeHtml(book.description)}</p>
                    <button class="btn borrow-btn">Borrow Now</button>
                    <button class="btn wishlist-btn">Add to Wishlist</button>
                `;
                bookGrid.appendChild(bookCard);
            });

            pageInfo.textContent = `Found ${filteredBooks.length} books`;
            if (prevBtn) prevBtn.disabled = true;
            if (nextBtn) nextBtn.disabled = true;
        } else {
            currentPage = 1;
            renderBooks();
        }
    });
}

// Category filter
document.querySelectorAll(".category-btn").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".category-btn").forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");
        currentCategory = button.dataset.category || "all";
        currentPage = 1;
        renderBooks();
    });
});

// Sort functionality
const sortSelect = document.getElementById("sort");
if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
        currentSort = e.target.value;
        currentPage = 1;
        renderBooks();
    });
}

// Pagination buttons
if (prevBtn) {
    prevBtn.addEventListener("click", () => {
        if (currentPage > 1) {
            currentPage--;
            renderBooks();
        }
    });
}
if (nextBtn) {
    nextBtn.addEventListener("click", () => {
        const filteredBooks = books.filter(book => currentCategory === "all" || book.category === currentCategory);
        const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderBooks();
        }
    });
}

// Borrow and Wishlist buttons (delegated)
if (bookGrid) {
    bookGrid.addEventListener("click", (e) => {
        if (e.target.classList.contains("borrow-btn")) {
            alert("Book borrowing initiated!");
        } else if (e.target.classList.contains("wishlist-btn")) {
            alert("Book added to wishlist!");
        }
    });
}

// Login/Signup buttons
document.querySelectorAll(".login-btn, .signup-btn").forEach(button => {
    button.addEventListener("click", () => {
        alert(`Redirecting to ${button.textContent} page!`);
    });
});

// Initial render
renderBooks();
