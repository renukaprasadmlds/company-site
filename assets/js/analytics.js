// Keep review traffic out of the production analytics property.
(function () {
  if (location.hostname !== "dhiphos.com" && location.hostname !== "www.dhiphos.com") return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
    wait_for_update: 500
  });
  gtag("js", new Date());
  gtag("config", "G-GHVMTXCPLV");

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = "https://www.googletagmanager.com/gtag/js?id=G-GHVMTXCPLV";
  document.head.appendChild(tag);
})();
