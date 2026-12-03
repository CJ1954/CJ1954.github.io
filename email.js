const contact = document.querySelector(".email-contact");
const toggle = contact.querySelector("summary");
const address = contact.querySelector(".email-address");
const copyButton = contact.querySelector(".email-actions button");
const status = contact.querySelector(".email-status");

if (navigator.clipboard?.writeText) {
  copyButton.hidden = false;
  copyButton.addEventListener("click", async () => {
    let message;
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      message = "Email address copied.";
    } catch {
      message = "Select the address above to copy it.";
    }
    if (contact.open) status.textContent = message;
  });
}

contact.addEventListener("toggle", () => {
  if (!contact.open) status.textContent = "";
});

contact.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || !contact.open) return;
  event.preventDefault();
  contact.open = false;
  toggle.focus();
});

function closeEmailPanelOutsideContact(event) {
  if (contact.open && !contact.contains(event.target)) contact.open = false;
}

document.addEventListener("click", closeEmailPanelOutsideContact);
document.addEventListener("focusin", closeEmailPanelOutsideContact);
