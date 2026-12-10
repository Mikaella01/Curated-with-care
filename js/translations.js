
const translations = {
  en: {
    home: "Home",
    shop: "Shop",
    collections: "Collections",
    giftBoxes: "Gift Boxes",
    ourStory: "Our Story",
    personalEdit: "Your Personal Edit",
    bag: "Bag",
    explore: "Explore the Collection",
    announcement: "A LITTLE LUXURY, THOUGHTFULLY CURATED",
    email: "Email address",
    firstName: "First name",
    lastName: "Last name",
    address: "Street name and house number",
    apartment: "Apartment, suite, etc. (optional)",
    city: "City",
    country: "Country",
    gift: "This is a gift",
    giftMessage: "Gift message",
    checkout: "Checkout",
    subtotal: "Subtotal",
    delivery: "Delivery",
    total: "Total"
  },

  ΕΛ: {
    home: "Αρχική",
    shop: "Κατάστημα",
    collections: "Συλλογές",
    giftBoxes: "Κουτιά Δώρου",
    ourStory: "Η Ιστορία μας",
    personalEdit: "Η Προσωπική σας Επιλογή",
    bag: "Καλάθι",
    explore: "Ανακαλύψτε τη Συλλογή",
    announcement: "ΛΙΓΗ ΠΟΛΥΤΕΛΕΙΑ, ΕΠΙΛΕΓΜΕΝΗ ΜΕ ΦΡΟΝΤΙΔΑ",
    email: "Διεύθυνση email",
    firstName: "Όνομα",
    lastName: "Επώνυμο",
    address: "Οδός και αριθμός κατοικίας",
    apartment: "Διαμέρισμα, όροφος κ.λπ. (προαιρετικό)",
    city: "Πόλη",
    country: "Χώρα",
    gift: "Αυτό είναι δώρο",
    giftMessage: "Μήνυμα δώρου",
    checkout: "Ολοκλήρωση αγοράς",
    subtotal: "Μερικό σύνολο",
    delivery: "Μεταφορικά",
    total: "Σύνολο"
  }
};

function setLanguage(language) {
  if (!translations[language]) return;

  localStorage.setItem("curatedLanguage", language);
  document.documentElement.lang = language;

  document.querySelectorAll("[data-translate]").forEach(element => {
    const key = element.dataset.translate;
    if (translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  document.querySelectorAll("[data-translate-placeholder]").forEach(element => {
    const key = element.dataset.translatePlaceholder;
    if (translations[language][key]) {
      element.placeholder = translations[language][key];
    }
  });

  document.querySelectorAll("[data-language]").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.language === language
    );
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const savedLanguage = localStorage.getItem("curatedLanguage") || "en";
  setLanguage(savedLanguage);
});
