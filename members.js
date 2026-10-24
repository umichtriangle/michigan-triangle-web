
const positions = {
  "Executive Operations": [
    "Alumni Relations - Abelard Sales"
  ],

  "Financial Operations": [
    "Accountant - Sam Rosenberg",
    "Grant Writing - Aiden Becker",
    "Fundraising - Theodore Mayoette"
  ],

  "External Affairs": [
    "Greek Relations - Mark Rees",
    "Social Chair - Connor Madriago",
    "Risk Manager - Thomas Ignaczak"
  ],

  "Membership Development": [
    "Brotherhood Advisors - Nick Frisch",
    "Academic Chair - Richard Carlos",
    "Professional Development - Theodore Mayoette",
    "Service and Philanthropy - Cooper Curtis",
    "Signature Events - Brent Armstrong"
  ],

  "Internal Operations": [
    "House Manager - Brent Armstrong",
    "Tech Consultant - Vivan Nyati",
    "House Improvements - Aidan Nuttle"
  ],

  "Public Relations": [
    "Marketing - Kevin Cetina",
    "Recruitment - Mark Rees, Connor Madriago, Aidan Nuttle, and Theodore Mayoette",
    "Apparel - Eric Lingg",
    "Webmaster - Vivan Nyati"
  ],

  "Brotherhood": [
    "Pledge Education - Andre Couto and Nick Frisch",
    "Historian - Abelard Sales",
    "Brotherhood Chair - Aidan Nuttle and Andres Link",
    "Health and Wellness - Cooper Curtis"
  ],

  "Judicial Board": [
    "Senior Justices - Andre Couto, Sang Kim, and Eli Grimsley",
    "Junior Justices - Richard Carlos and Sam Martin"
  ]
};

const members = {
  "General Fraternity Members": [
    "Arya Kakarlapudi",
    "Elijah Pineda-Rodriguez",
    "Emory Townley",
    "Arnav Sadasivan",
    "Bob Wei",
    "Ishan Sinha",
    "Kevin Yuan",
    "Lucas Desousa",
    "Will Eubank",
    "Adam Abulaban",
    "Bao Duong",
    "Brandon Truong",
    "Calvin Cater",
    "Elan Ronen",
    "Ethan King",
    "Jack Galasso",
    "Philippe Bertrand",
    "Saksham Singh",
    "Will Scott",
    "Ayush Lingam",
    "Connor Shifflett",
    "Gabriel Guitar",
    "Gavin Haroche",
    "Griffin Moore"
  ]
};

// ===================================
// EASTER EGG IMAGE PATHS
// ===================================

const eggImages = {
  sam: [
    "assets/img/easteregg/riley1.jpeg",
    "assets/img/easteregg/riley2.jpeg",
    "assets/img/easteregg/riley3.jpeg"
  ],

  sang: "assets/img/easteregg/sang_unc.png",

  andres: "assets/img/easteregg/big_link.png",

  aidan: [
    "assets/img/easteregg/nuttle2.png",
    "assets/img/easteregg/nuttle.png"
  ]
};

// Preload images for faster display
[
  ...eggImages.sam,
  eggImages.sang,
  eggImages.andres,
  ...eggImages.aidan
].forEach(src => {
  const image = new Image();
  image.src = src;
});

// ===================================
// IMAGE POPUP SYSTEM
// ===================================

function showImageEgg(
  imageSources,
  {
    cycleOnImageClick = false,
    cycleAutomatically = false
  } = {}
) {

  // Prevent multiple popups
  if (document.getElementById("member-easteregg-overlay")) {
    return;
  }

  const sources = Array.isArray(imageSources)
    ? imageSources
    : [imageSources];

  let current = 0;
  let intervalId = null;
  let timeoutId = null;

  // Fullscreen overlay
  const overlay = document.createElement("div");

  overlay.id = "member-easteregg-overlay";

  overlay.setAttribute("role", "dialog");
  overlay.setAttribute(
    "aria-label",
    "Member easter egg image"
  );

  overlay.style.cssText = `
    position: fixed;
    inset: 0;
    z-index: 2147483647;
    background: rgba(0, 0, 0, 0.96);
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  `;

  // Image
  const picture = document.createElement("img");

  picture.src = sources[0];
  picture.alt = "Easter egg";

  // Fit image without zooming or cropping
  picture.style.cssText = `
    display: block;
    width: auto;
    height: auto;
    max-width: 90vw;
    max-height: 85vh;
    max-height: 85dvh;
    object-fit: contain;
    cursor: ${cycleOnImageClick ? "pointer" : "default"};
    user-select: none;
  `;

  // Close button
  const closeButton = document.createElement("button");

  closeButton.type = "button";
  closeButton.textContent = "×";

  closeButton.setAttribute(
    "aria-label",
    "Close image"
  );

  closeButton.style.cssText = `
    position: absolute;
    top: 12px;
    right: 18px;
    color: white;
    background: transparent;
    border: 0;
    font-size: 42px;
    line-height: 1;
    padding: 8px;
    cursor: pointer;
    z-index: 1;
  `;

  // Close popup function
  function close() {

    clearInterval(intervalId);
    clearTimeout(timeoutId);

    document.removeEventListener(
      "keydown",
      onKeyDown
    );

    overlay.remove();
  }

  function onKeyDown(event) {
    if (event.key === "Escape") {
      close();
    }
  }

  // ===================================
  // AIDAN IMAGE TOGGLE
  // ===================================

  if (cycleOnImageClick) {

    picture.addEventListener("click", () => {

      current = (current + 1) % sources.length;

      picture.src = sources[current];

    });
  }

  // Clicking the background closes popup
  overlay.addEventListener("click", event => {

    if (event.target === overlay) {
      close();
    }

  });

  closeButton.addEventListener("click", close);

  document.addEventListener(
    "keydown",
    onKeyDown
  );

  overlay.append(picture, closeButton);

  document.body.appendChild(overlay);

  // ===================================
  // SAM ROSENBERG JUMPSCARE
  // ===================================

  if (cycleAutomatically) {

    // Switch every 0.5 seconds
    intervalId = setInterval(() => {

      current = (current + 1) % sources.length;

      picture.src = sources[current];

    }, 500);

    // End after 3.5 seconds
    timeoutId = setTimeout(close, 3500);
  }
}

// ===================================
// NAME CLICK HANDLERS
// ===================================

const easterEggNames = {

  "Sam Rosenberg": () => {
    showImageEgg(eggImages.sam, {
      cycleAutomatically: true
    });
  },

  "Sang Kim": () => {
    showImageEgg(eggImages.sang);
  },

  "Andres Link": () => {
    showImageEgg(eggImages.andres);
  },

  "Aidan Nuttle": () => {
    showImageEgg(eggImages.aidan, {
      cycleOnImageClick: true
    });
  }

};

// ===================================
// RENDER CLICKABLE NAMES
// ===================================

function renderPosition(text, container) {

  const line = document.createElement("span");

  // Detect all four easter egg names
  const pieces = text.split(
    /(Sam Rosenberg|Sang Kim|Andres Link|Aidan Nuttle)/g
  );

  for (const piece of pieces) {

    if (easterEggNames[piece]) {

      // Make special names clickable
      const button = document.createElement("button");

      button.type = "button";
      button.textContent = piece;

      // Make button look like ordinary text
      button.style.cssText = `
        background: none;
        border: 0;
        padding: 0;
        margin: 0;
        color: inherit;
        font: inherit;
        line-height: inherit;
        cursor: pointer;
      `;

      button.addEventListener(
        "click",
        easterEggNames[piece]
      );

      line.appendChild(button);

    } else {

      // Normal text remains unchanged
      line.appendChild(
        document.createTextNode(piece)
      );

    }
  }

  container.append(
    line,
    document.createElement("br")
  );
}

// ===================================
// RENDER MEMBER LIST
// ===================================

function renderMembers() {

  const container = document.getElementById(
    "chairholder_and_members"
  );

  if (!container) {
    return;
  }

  // Clear old content
  container.innerHTML = "";

  // Render each section
  for (
    const [sectionName, sectionPositions]
    of Object.entries(positions)
  ) {

    // Section heading
    const heading = document.createElement("u");
    const bold = document.createElement("b");

    bold.textContent = sectionName;

    heading.appendChild(bold);

    container.append(
      heading,
      document.createElement("br")
    );

    // Render each position
    for (const position of sectionPositions) {

      renderPosition(position, container);

    }

    container.appendChild(
      document.createElement("br")
    );
  }

  // General members heading
  const heading = document.createElement("u");
  const bold = document.createElement("b");

  bold.textContent = "General Fraternity Members";

  heading.appendChild(bold);

  container.append(
    heading,
    document.createElement("br")
  );

  // General members list
  const names = document.createElement("span");

  names.textContent =
    members["General Fraternity Members"].join(", ");

  container.appendChild(names);
}

// Run after the page has loaded
if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    renderMembers
  );

} else {

  renderMembers();

}
