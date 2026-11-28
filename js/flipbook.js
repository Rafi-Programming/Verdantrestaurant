// Edit this array when the restaurant's real menu is confirmed.
const menuItems = [
  { category: "SEASONAL SELECTION", name: "Menu item name", description: "Dish description to be confirmed.", price: "Price on request", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=90", alt: "A plated dish" },
  { category: "FROM THE KITCHEN", name: "Menu item name", description: "Dish description to be confirmed.", price: "Price on request", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=90", alt: "A plated dish" },
  { category: "SEASONAL SELECTION", name: "Menu item name", description: "Dish description to be confirmed.", price: "Price on request", image: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1100&q=90", alt: "A plated dish" },
  { category: "DESSERT", name: "Menu item name", description: "Dish description to be confirmed.", price: "Price on request", image: "https://images.unsplash.com/photo-1753791271869-b7c8e5736edd?auto=format&fit=crop&w=1100&q=90", alt: "A plated dessert" }
];
const book = document.querySelector(".book");
const dotContainer = document.querySelector(".page-dots");
if (book && dotContainer) {
  let active = 0;
  const image = document.querySelector("#dish-image");
  function showPage(index, direction = "next") {
    active = (index + menuItems.length) % menuItems.length;
    const item = menuItems[active];
    book.classList.remove("turn", "turn-back");
    void book.offsetWidth;
    book.classList.add(direction === "previous" ? "turn-back" : "turn");
    image.src = item.image;
    image.alt = item.alt;
    document.querySelector("#dish-category").textContent = item.category;
    document.querySelector("#dish-name").textContent = item.name;
    document.querySelector("#dish-description").textContent = item.description;
    document.querySelector("#dish-price").textContent = item.price;
    dotContainer.querySelectorAll("button").forEach((dot, i) => {
      dot.classList.toggle("active", i === active);
      dot.setAttribute("aria-current", i === active ? "page" : "false");
    });
  }
  menuItems.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "page-dot";
    dot.setAttribute("aria-label", `Show menu page ${i + 1}`);
    dot.addEventListener("click", () => showPage(i, i < active ? "previous" : "next"));
    dotContainer.append(dot);
  });
  document.querySelectorAll("#book-next, .book-arrow.next").forEach(button => button.addEventListener("click", () => showPage(active + 1)));
  document.querySelectorAll("#book-prev, .book-arrow.prev").forEach(button => button.addEventListener("click", () => showPage(active - 1, "previous")));
  showPage(0);
}
