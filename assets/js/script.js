(function () {
  "use strict";

  document.getElementById("year").textContent = new Date().getFullYear();

  // Bookmarks to the single-page site now lead to the corresponding detail pages.
  if (document.getElementById("home-heading")) {
    const destinations = new Map([
      ["#migration", "sap-dm-migration.html#migration"],
      ["#engage", "sap-dm-migration.html#engage"],
      ["#layers", "sap-dm-migration.html#layers"],
      ["#work", "work.html"],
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
    menu.textContent = open ? "Close menu" : "Menu";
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

  const applications = document.querySelector("[data-applications]");
  if (applications) {
    const panels = Array.from(applications.querySelectorAll(".application-panel"));
    const tabs = document.createElement("div");
    tabs.className = "application-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", "Industrial applications");
    tabs.setAttribute("aria-orientation", "vertical");
    const buttons = panels.map(function (panel, index) {
      const button = document.createElement("button");
      button.type = "button";
      button.id = panel.id + "-tab";
      button.textContent = panel.querySelector("h3").textContent;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", panel.id);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", button.id);
      panel.tabIndex = 0;
      button.addEventListener("click", () => selectApplication(index));
      button.addEventListener("keydown", function (event) {
        const last = panels.length - 1;
        const next = { ArrowDown: (index + 1) % panels.length, ArrowUp: (index + last) % panels.length, Home: 0, End: last }[event.key];
        if (next === undefined) return;
        event.preventDefault();
        selectApplication(next);
        buttons[next].focus();
      });
      tabs.append(button);
      return button;
    });
    function selectApplication(index) {
      buttons.forEach(function (button, position) {
        const selected = position === index;
        button.setAttribute("aria-selected", String(selected));
        button.tabIndex = selected ? 0 : -1;
        panels[position].hidden = !selected;
      });
    }
    applications.prepend(tabs);
    applications.classList.add("is-enhanced");
    selectApplication(0);
  }

  const form = document.getElementById("inquiry");
  if (!form) return;
  const partner = form.hasAttribute("data-partner");
  const interest = form.elements.namedItem("interest");
  const requested = new URLSearchParams(location.search).get("interest");
  if (interest && Array.from(interest.options).some(option => option.value === requested)) {
    interest.value = requested;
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
    const topic = partner ? "Design partner collaboration" : interest.selectedOptions[0].textContent;
    const subject = "Dhiphos inquiry — " + topic + " — " + field("company");
    const body = ["Hello Dhiphos team,", "", "Name: " + field("name"), "Work email: " + field("email"),
      "Company: " + field("company"), "Primary interest: " + topic];
    const details = partner
      ? [["Role", "role"], ["Manufacturing industry", "industry"], ["Problem or use case", "message"],
        ["Relevant systems", "stack"], ["Desired outcome", "outcome"]]
      : [["Current systems", "stack"], ["Project details", "message"]];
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
