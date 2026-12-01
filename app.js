const categoryNav = document.querySelector("#category-nav");
const menuContent = document.querySelector("#menu-content");
const groupTabs = document.querySelectorAll(".group-tab");

function renderMenu(groupId) {
  const group = window.menuData[groupId];
  categoryNav.replaceChildren();
  menuContent.replaceChildren();
  categoryNav.setAttribute("aria-label", `${group.label} categories`);

  group.categories.forEach((category) => {
    const link = document.createElement("a");
    link.className = "category-link";
    link.href = `#${category.id}`;
    link.textContent = category.title;
    categoryNav.append(link);

    const section = document.createElement("section");
    section.className = "menu-category";
    section.id = category.id;

    const heading = document.createElement("h2");
    heading.textContent = category.title;
    section.append(heading);

    const divider = document.createElement("div");
    divider.className = "category-divider";
    divider.setAttribute("aria-hidden", "true");
    section.append(divider);

    const items = document.createElement("div");
    items.className = "menu-items";

    category.items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "menu-item";

      const details = document.createElement("div");
      details.className = "item-details";

      const name = document.createElement("h3");
      name.textContent = item.name;
      details.append(name);

      if (item.description) {
        const description = document.createElement("p");
        description.className = "item-description";
        description.textContent = item.description;
        details.append(description);
      }

      const price = document.createElement("span");
      price.className = "item-price";
      price.textContent = `${item.price} ALL`;

      card.append(details, price);
      items.append(card);
    });

    section.append(items);
    menuContent.append(section);
  });
}

groupTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    groupTabs.forEach((otherTab) => {
      otherTab.setAttribute("aria-pressed", String(otherTab === tab));
    });
    renderMenu(tab.dataset.group);
  });
});

renderMenu("drinks");
