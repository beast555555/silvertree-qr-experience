const confirmFollow = document.getElementById("confirm-follow");
const feedbackSection = document.getElementById("feedback-section");
const offerSection = document.getElementById("offer-section");
const offerButton = document.getElementById("offer-button");
const offerResult = document.getElementById("offer-result");

confirmFollow.addEventListener("click", () => {
  feedbackSection.setAttribute("aria-disabled", "false");
  offerSection.setAttribute("aria-disabled", "false");
  offerButton.disabled = false;
  offerButton.classList.add("enabled");
  confirmFollow.textContent = "Instagram follow confirmed ✓";
  confirmFollow.disabled = true;
  feedbackSection.scrollIntoView({behavior:"smooth", block:"start"});
});


const reviewDraft = document.getElementById("review-draft");
const copyOpenButton = document.getElementById("copy-open-review");
const copyStatus = document.getElementById("copy-status");
const googleReviewUrl = "https://www.google.com/maps";

const keywordPool = [
  "Product quality", "Design variety", "Staff helpfulness", "Store ambience",
  "Pricing", "Value for money", "Product selection", "Shopping experience",
  "Customer service", "Product details", "Collection", "Availability",
  "After-sales support", "Comfort", "Packaging", "Suggestions for improvement",
  "Wait time", "Overall experience", "Unique designs", "Clarity of information"
];

const keywordConnectors = [
  "I also noticed: {keywords}.",
  "Other parts of my experience included: {keywords}.",
  "I would also mention: {keywords}.",
  "My visit also involved: {keywords}.",
  "A few other points from my experience: {keywords}.",
  "I also wanted to share my thoughts on: {keywords}.",
  "My experience also covered: {keywords}.",
  "Some additional things I noticed were: {keywords}."
];

const selectedConnector = pickRandom(keywordConnectors, 1)[0];

function pickRandom(items, count) {
  const shuffled = [...items];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled.slice(0, count);
}

// Suggestions are randomized on each fresh page load, and remain optional.
const keywordContainer = document.getElementById("keywords");
pickRandom(keywordPool, 8).forEach(word => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = word;
  button.addEventListener("click", () => {
    button.classList.toggle("selected");
    buildReviewDraft();
  });
  keywordContainer.appendChild(button);
});

function buildReviewDraft() {
  const selectedKeywords = [...document.querySelectorAll(".keywords button.selected")]
    .map(item => item.textContent.trim());
  const parts = [];
  if (selectedKeywords.length) {
    parts.push(selectedConnector.replace("{keywords}", selectedKeywords.join(", ").toLowerCase()));
  }
  reviewDraft.value = parts.join(" ");
}

reviewDraft.addEventListener("input", () => {
  // Keep customer edits in the draft; they are copied as written.
});

copyOpenButton.addEventListener("click", async () => {
  const textToCopy = reviewDraft.value.trim();
  if (!textToCopy) {
    copyStatus.textContent = "Please select at least one optional keyword, or write directly in the review draft box.";
    return;
  }

  // Open Google from the customer's click; customer reviews and submits the text themselves.
  const reviewWindow = window.open(googleReviewUrl, "_blank", "noopener,noreferrer");
  try {
    await navigator.clipboard.writeText(textToCopy);
    copyStatus.textContent = "Review draft copied! Paste it into Google, edit if needed, and submit it yourself.";
  } catch (error) {
    copyStatus.textContent = "Google opened. Copy the text from the draft box above, then paste it into Google.";
  }
  if (!reviewWindow) {
    copyStatus.textContent += " If Google did not open, allow pop-ups and try again.";
  }
});

offerButton.addEventListener("click", () => {
  if (offerButton.disabled) return;
  offerResult.hidden = false;
  offerResult.scrollIntoView({behavior:"smooth", block:"center"});
});
