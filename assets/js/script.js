(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  // Bookmarks to the single-page site now lead to the corresponding detail pages.
  if (document.getElementById("home-heading")) {
    const destinations = new Map([
      ["#migration", "sap-dm-migration.html#migration"],
      ["#engage", "sap-dm-migration.html#engage"],
      ["#layers", "sap-dm-migration.html#layers"],
      ["#work", "company.html#experience"],
      ["#featured-work", "company.html#experience"],
      ["#contact", "contact.html"]
    ]);
    function followOldBookmark() {
      const destination = destinations.get(location.hash);
      if (destination) location.replace(destination);
    }
    followOldBookmark();
    window.addEventListener("hashchange", followOldBookmark);
  }

  const header = document.querySelector(".masthead");
  const menu = header.querySelector(".menu-toggle");
  const navigation = document.getElementById("primary-nav");
  menu.hidden = false;
  header.classList.add("menu-ready");

  function setMenu(open) {
    header.classList.toggle("is-open", open);
    menu.setAttribute("aria-expanded", String(open));
    menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }
  menu.addEventListener("click", function () {
    setMenu(menu.getAttribute("aria-expanded") !== "true");
  });
  header.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && header.classList.contains("is-open")) {
      setMenu(false);
      menu.focus();
    }
  });
  navigation.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });

  const form = document.getElementById("inquiry");
  if (!form) return;
  const interest = form.elements.namedItem("interest");
  const requested = new URLSearchParams(location.search).get("interest");
  const previousTopics = new Map([
    ["agents", "ai"], ["factory", "ai"], ["tuning", "ai"], ["rlhf", "ai"],
    ["connectivity", "manufacturing"], ["both", "exploring"]
  ]);
  const topicValue = previousTopics.get(requested) || requested;
  if (Array.from(interest.options).some(option => option.value === topicValue)) {
    interest.value = topicValue;
  }
  form.hidden = false;

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const field = name => form.elements.namedItem(name).value.trim();
    for (const input of form.querySelectorAll("[required]")) {
      if (!input.value.trim()) {
        input.value = "";
        input.reportValidity();
        return;
      }
    }
    const topic = interest.selectedOptions[0].textContent;
    const subject = "Dhiphos inquiry — " + topic + " — " + field("company");
    const body = ["Hello Dhiphos team,", "", "Name: " + field("name"), "Work email: " + field("email"),
      "Company: " + field("company"), "Primary interest: " + topic];
    const details = [["Current systems", "stack"], ["Project details", "message"]];
    for (const [label, name] of details) {
      if (field(name)) body.push("", label + ": " + field(name));
    }
    body.push("", "Best regards,", field("name"));
    const draft = "mailto:info@dhiphos.com?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body.join("\r\n"));
    const status = document.getElementById("inquiry-status");
    const retry = document.createElement("a");
    retry.href = draft;
    retry.textContent = "Open the draft again";
    status.replaceChildren("Opening your email app. ", retry, ".");
    window.location.href = draft;
  });
})();
