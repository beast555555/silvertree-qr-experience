# SILVERTREE mobile customer experience

- Single, vertically scrollable, responsive page based on the supplied hand-drawn layout.
- Header contains a circular logo area and shop name/details.
- Instagram follow link appears first. The customer taps “I've followed SILVERTREE” to unlock the feedback and offer sections.
- Customers can select a star rating, choose descriptive keywords (which are inserted into the feedback box), and optionally open Google Maps to write a review.
- The Apply for offer button remains disabled until the customer confirms the Instagram follow.

## Before launch
1. Replace the generic Instagram link in `index.html` with the shop's actual Instagram profile.
2. Replace the generic Google Maps link with the shop's Google Business Profile review link.
3. Replace the temporary tree emblem in `assets/` with the official SILVERTREE logo if supplied.
4. The confirmation button is a customer self-confirmation; a static website cannot verify an Instagram follow.
5. Google reviews are voluntary and must reflect genuine customer experiences. Do not offer rewards in exchange for Google reviews.

Open `index.html` to preview. Upload the folder contents to the chosen hosting location.


## Review draft flow
- Customer can select optional descriptive keywords and write their own feedback.
- The page combines those inputs into an editable-before-copy review draft.
- “Copy review & open Google” copies the draft to the clipboard and opens the Google Maps destination.
- Customer must paste and submit the review themselves. The website cannot automatically insert or submit text inside Google's review editor.
- Replace the generic Google Maps URL in `app.js` with SILVERTREE's direct Google review link before launch.
- Keep keywords optional; do not ask customers to include specific wording or offer rewards in exchange for Google reviews.


## Latest changes
- SILVERTREE Instagram button now links to https://www.instagram.com/silvertreeindia/.
- Logo is displayed directly in the header without a circular frame.
- Optional keyword suggestions and feedback starter prompts are randomized on each fresh page load.
- Customers can write their own feedback; only their own words and selected optional descriptors are included in the draft.
- “Copy review & open Google” copies the draft and opens Google Maps. Customer must paste, review, edit if desired, and submit it themselves.
- The Google destination is still a generic Maps link; replace `googleReviewUrl` in `app.js` with SILVERTREE's direct Google review link before launch.
- Static site uses self-confirmation for Instagram follow; it cannot independently verify follows.
- Do not incentivize Google reviews or require positive wording. Suggestions are optional and include neutral/constructive topics.


## Feedback layout refinement
- Removed the “Need help getting started?” sentence-starter section.
- Removed the repeated fixed “Other details I noticed” wording. The keyword connector is now randomized for each page visit.
- Google review draft is editable, and the customer's edits are preserved when copying.


## Latest feedback layout change
- Removed the separate “Your feedback” text-entry section.
- Customers now choose optional experience keywords; the review draft is generated from selected keywords and remains editable before copying.


## Rating flow update
- Removed the star-rating selector from the SILVERTREE website.
- Customers choose their star rating directly on Google's review form after opening it.
