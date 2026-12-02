const categoryNav = document.querySelector("#category-nav");
const menuContent = document.querySelector("#menu-content");
const groupTabs = document.querySelectorAll(".group-tab");
const feedbackDialog = document.querySelector("#feedback-dialog");
const feedbackForm = document.querySelector("#feedback-form");
const feedbackStatus = document.querySelector("#feedback-status");

document.querySelector("#feedback-trigger").addEventListener("click", () => {
  feedbackStatus.textContent = "";
  feedbackDialog.showModal();
});

document.querySelectorAll("[data-close-feedback]").forEach((button) => {
  button.addEventListener("click", () => feedbackDialog.close());
});

feedbackDialog.addEventListener("click", (event) => {
  if (event.target === feedbackDialog) {
    feedbackDialog.close();
  }
});

feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const feedback = [
    ["What you liked", document.querySelector("#feedback-liked").value.trim()],
    ["What you didn't like", document.querySelector("#feedback-disliked").value.trim()],
    ["What could be better", document.querySelector("#feedback-improve").value.trim()]
  ];

  if (!feedback.some(([, response]) => response)) {
    feedbackStatus.textContent = "Please fill in at least one answer before continuing.";
    document.querySelector("#feedback-liked").focus();
    return;
  }

  const body = feedback
    .map(([question, response]) => `${question}:\n${response || "Not provided"}`)
    .join("\n\n");
  const subject = encodeURIComponent("Art Thur Bistro menu feedback");
  feedbackDialog.close();
  window.location.href = `mailto:qazimdedja@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
});

function renderMenu(groupId) {
  const group = window.menuData[groupId];
  categoryNav.replaceChildren();
  menuContent.replaceChildren();
  categoryNav.setAttribute("aria-label", `${group.label} categories`);
  categoryNav.hidden = group.categories.length < 2;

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
      if (item.comingSoon) {
        card.classList.add("is-coming-soon");
      }

      const details = document.createElement("div");
      details.className = "item-details";

      const name = document.createElement("h3");
      name.textContent = item.name;
      if (item.comingSoon) {
        const status = document.createElement("span");
        status.className = "item-status";
        status.textContent = "Coming Soon";
        name.append(" ", status);
      }
      details.append(name);

      if (item.description) {
        const description = document.createElement("p");
        description.className = "item-description";
        description.textContent = item.description;
        details.append(description);
      }

      const itemElements = [details];
      if (item.price !== undefined) {
        const price = document.createElement("span");
        price.className = "item-price";
        price.textContent = `${item.price} ALL`;
        itemElements.push(price);
      }

      card.append(...itemElements);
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
