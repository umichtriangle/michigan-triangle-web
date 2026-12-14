(() => {
  const positions = {
    "Executive Operations": [
      "Alumni Relations - Mark Mantay"
    ],
    "Financial Operations": [
      "Accountant - Sam Dong",
      "Grant Writing - Liam Hoover",
      "Fundraising - Gavin Hodapp"
    ],
    "External Affairs": [
      "Greek Relations - Jackson Gardner",
      "Social Chair - Cooper Curtis",
      "Risk Managers - Brent Armstrong and Andres Link"
    ],
    "Membership Development": [
      "Brotherhood Advisor - Tommy Hayman",
      "Academic Chair - Richard Carlos",
      "Professional Development - Brent Armstrong",
      "Service and Philanthropy - Zach Yellen",
      "Signature Events - Joey Brar"
    ],
    "Internal Operations": [
      "House Manager - Eric Lingg",
      "Tech Consultant - Joey Brar",
      "House Improvements - Will Eubank"
    ],
    "Public Relations": [
      "Marketing - Kevin Cetina",
      "Recruitment - Eric Lingg and Jackson Gardner",
      "Apparel - Don Pham",
      "Webmaster - Vivan Nyati"
    ],
    "Brotherhood": [
      "Historian - Gavin Hodapp",
      "Brotherhood Chair - Tommy Hayman and Liam Hoover",
      "Health and Wellness - Gavin Haroche"
    ],
    "Judicial Board": [
      "Senior Justices - Miles Kohn, Jack Galasso, and Liam Hoover",
      "Junior Justices - Rishi Lokesh and Richard Carlos"
    ],
    "Triangle Sweetheart": [
      "Brook Hester"
    ]
  };

  const activeMembers = [
    "Aidan Nuttle", "Vivan Nyati", "Eric Lingg", "Abelard Sales",
    "Adam Abulaban", "Adam Schroeder", "Aiden Becker", "Alex Simpson",
    "Andre Couto", "Andres Link", "Arnav Sadasivan", "Arya Kakarlapudi",
    "Ayush Lingam", "Bao Duong", "Brandon Truong", "Brent Armstrong",
    "Charlie Wang", "Connor Madriago", "Connor Shifflett", "Cooper Curtis",
    "Cooper Riddle", "Don Pham", "Elan Ronen", "Eli Grimsley",
    "Elijah Pineda-Rodriguez", "Elijah Uribe", "Emory Townley", "Ethan King",
    "Gabe Guitar", "Gavin Haroche", "Gavin Hodapp", "Griffin Moore",
    "Harish Sangeetham", "Ishan Sinha", "Jack Davies", "Jack Galasso",
    "Jackson Gardner", "Joey Brar", "Kevin Cetina", "Liam Hoover",
    "Liam Raether", "Rishi Lokesh", "Lucas", "Mark Mantay",
    "Mark Rees", "Miles Kohn", "Nate Dykstra", "Nick Frisch",
    "Philippe Bertrand", "Richard Carlos", "Saksham Singh", "Sam Rosenberg",
    "Sam Dong", "Sam Martin", "Sang Kim", "Theodore Mayotte",
    "Thomas Ignaczak", "Tommy Hayman", "Will Eubank", "Will Scott",
    "Zach Yellen"
  ];

  const memberNames = [
    "Sam Rosenberg",
    "Sang Kim",
    "Mark Rees",
    "Theodore Mayotte",
    "Connor Madriago",
    "Ayush Lingam",
    "Kevin Cetina",
    "Abelard Sales",
    "Gavin Hodapp",
    "Cooper Curtis",
    "Jack Galasso",
    "Nick Frisch",
    "Richard Carlos",
    "Brent Armstrong",
    "Gavin Haroche",
    "Andres Link",
    "Aidan Nuttle",
    "Miles Kohn"
  ];
  const allowedHashes = new Set([
    "1c9cc7ecf9a63e61de2c3b62a47c3589af0e9ae16f11b6bec46431b65eb27df4",
    "a628295d6137a6eafea7d2cf5d04e0221c30c16ec44ac13127795c4a1a6c0f63",
    "5b474b9adb0c44b8bb7b852c6deab4c16aa6fd2fa66692a6ef0ce9a1cca77655",
    "5e0b9a1c7514188c9ed0c75a69da5ee0af03b26a1ec83f5db30a8232d47a9e42"
  ]);
  let imagePaths;
  const unlockForm = document.getElementById("member-unlock");
  const passwordInput = document.getElementById("member-password");
  const unlockButton = unlockForm.querySelector("button");
  const unlockStatus = document.getElementById("member-unlock-status");

  unlockForm.addEventListener("submit", async event => {
    event.preventDefault();
    if (unlockButton.disabled || imagePaths) return;
    unlockButton.disabled = true;
    unlockStatus.textContent = "Checking password…";
    try {
      const input = new TextEncoder().encode(passwordInput.value.toLowerCase());
      passwordInput.value = "";
      const digest = await crypto.subtle.digest("SHA-256", input);
      const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
      if (!allowedHashes.has(hash)) {
        unlockStatus.textContent = "Incorrect password. Try again.";
        passwordInput.focus();
        return;
      }

      const response = await fetch("assets/js/member-media.json?v=w27-roster");
      if (!response.ok) throw new Error("Could not load images");
      const paths = JSON.parse(atob(await response.json()));
      if (!memberNames.every(name => Array.isArray(paths[name]) && paths[name].length > 0
          && paths[name].every(path => typeof path === "string"))) {
        throw new Error("Invalid image list");
      }
      imagePaths = paths;
      passwordInput.disabled = true;
      unlockStatus.textContent = "Unlocked. Click a member’s name to see their Easter egg.";
    } catch (error) {
      unlockStatus.textContent = "Unable to unlock. Please try again using HTTPS or localhost.";
    } finally {
      unlockButton.disabled = Boolean(imagePaths);
    }
  });

  function openEasterEgg(name) {
    if (!imagePaths) {
      passwordInput.focus();
      return;
    }
    if (document.getElementById("member-easteregg-overlay")) return;

    const paths = imagePaths[name];
    let index = 0;
    let intervalId;
    let timeoutId;

    const overlay = document.createElement("div");
    overlay.id = "member-easteregg-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", name + " easter egg");
    overlay.style.cssText = `
      position:fixed; inset:0; z-index:2147483647;
      background:rgba(0,0,0,.96);
      display:flex; align-items:center; justify-content:center;
      overflow:hidden;
    `;

    const picture = document.createElement("img");
    picture.src = paths[0];
    picture.alt = name + " easter egg";
    picture.style.cssText = `
      display:block; width:auto; height:auto;
      max-width:90vw; max-height:85vh; max-height:85dvh;
      object-fit:contain; user-select:none;
      cursor:${name === "Aidan Nuttle" ? "pointer" : "default"};
    `;

    // If a filename/path is wrong, show a useful message instead of a blank screen.
    picture.onerror = () => {
      picture.alt = "Image could not load: " + paths[index];
    };

    function close() {
      clearInterval(intervalId);
      clearTimeout(timeoutId);
      document.removeEventListener("keydown", onKeyDown);
      overlay.remove();
    }

    function onKeyDown(event) {
      if (event.key === "Escape") close();
    }

    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.textContent = "×";
    closeButton.setAttribute("aria-label", "Close image");
    closeButton.style.cssText = `
      position:absolute; top:12px; right:18px; z-index:1;
      padding:8px; background:transparent; border:0;
      color:white; font-size:42px; line-height:1; cursor:pointer;
    `;
    closeButton.addEventListener("click", close);
    overlay.addEventListener("click", event => {
      if (event.target === overlay) close();
    });
    document.addEventListener("keydown", onKeyDown);

    // Aidan alternates images on each image click.
    if (name === "Aidan Nuttle") {
      picture.addEventListener("click", () => {
        index = (index + 1) % paths.length;
        picture.src = paths[index];
      });
    }

    overlay.append(picture, closeButton);
    document.body.appendChild(overlay);

    // Sam: automatically rotate the three Riley images for 3.5 seconds.
    if (name === "Sam Rosenberg") {
      intervalId = setInterval(() => {
        index = (index + 1) % paths.length;
        picture.src = paths[index];
      }, 500);
      timeoutId = setTimeout(close, 3500);
    }
  }

  const escapedNames = memberNames.map(name => name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const easterEggNames = new RegExp("(" + escapedNames.join("|") + ")", "g");

  function appendMemberText(text, container) {
    const pieces = text.split(easterEggNames);

    pieces.forEach(piece => {
      if (memberNames.includes(piece)) {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = piece;
        button.style.cssText = `
          background:transparent; border:0; padding:0; margin:0;
          color:inherit; font:inherit; line-height:inherit;
          text-align:inherit; cursor:pointer;
        `;
        button.dataset.memberEasterEgg = piece;
        container.appendChild(button);
      } else {
        container.appendChild(document.createTextNode(piece));
      }
    });
  }

  document.querySelectorAll("#testimonials .profile h3").forEach(heading => {
    const name = heading.textContent.trim();
    if (memberNames.includes(name)) {
      heading.replaceChildren();
      appendMemberText(name, heading);
    }
  });

  // Swiper clones slides in loop mode, so handle clicks on the cloned buttons too.
  document.addEventListener("click", event => {
    const button = event.target.closest("button[data-member-easter-egg]");
    if (!button) return;

    const name = button.dataset.memberEasterEgg;
    openEasterEgg(name);
  });

  const container = document.getElementById("chairholder_and_members");
  if (!container) return;
  container.replaceChildren();

  for (const [sectionName, rows] of Object.entries(positions)) {
    const heading = document.createElement("u");
    const bold = document.createElement("b");
    bold.textContent = sectionName;
    heading.appendChild(bold);
    container.append(heading, document.createElement("br"));

    rows.forEach(text => {
      const row = document.createElement("span");
      appendMemberText(text, row);
      container.append(row, document.createElement("br"));
    });
    container.appendChild(document.createElement("br"));
  }

  const heading = document.createElement("u");
  const bold = document.createElement("b");
  bold.textContent = activeMembers.length + " Active Members";
  heading.appendChild(bold);
  container.append(heading, document.createElement("br"));

  const memberList = document.createElement("span");
  appendMemberText(activeMembers.join(", "), memberList);
  container.appendChild(memberList);
})();
