// اختصارات بسيطة للتعامل مع عناصر الصفحة
function byId(id) {
  return document.getElementById(id);
}

function write(id, value) {
  byId(id).textContent = value;
}

function show(id, visible) {
  byId(id).classList.toggle("hidden", !visible);
}

async function getData(url, timeout = 10000) {
  const response = await fetch(url, { signal: AbortSignal.timeout(timeout) });
  if (!response.ok) throw new Error("HTTP " + response.status);
  return response.json();
}

// القائمة الجانبية والتنقل بين الأقسام
const links = document.querySelectorAll(".nav-link");
let activeSection = "today-in-space";
const statusBySection = {};

function setStatus(section, label) {
  statusBySection[section] = label;
  if (section !== activeSection) return;
  write("data-label", label);
  byId("status-dot").classList.toggle("saved", label !== "Live Data");
  byId("status-dot").title = label;
}

function toggleMenu(open) {
  byId("sidebar").classList.toggle("sidebar-open", open);
  byId("sidebar-toggle").setAttribute("aria-expanded", open);
  show("overlay", open);
}

function changeSection() {
  const hash = location.hash.slice(1);
  activeSection = ["launches", "planets"].includes(hash)
    ? hash
    : "today-in-space";
  for (const section of document.querySelectorAll(".app-section")) {
    show(section.id, section.id === activeSection);
  }
  for (const link of links) {
    link.setAttribute(
      "aria-current",
      link.dataset.section === activeSection ? "page" : "false",
    );
  }
  setStatus(activeSection, statusBySection[activeSection] || "Updating");
  toggleMenu(false);
  window.scrollTo(0, 0);
}

byId("sidebar-toggle").onclick = () => toggleMenu(true);
byId("overlay").onclick = () => toggleMenu(false);
for (const link of links) link.onclick = () => toggleMenu(false);
window.addEventListener("hashchange", changeSection);
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") toggleMenu(false);
});

// نافذة التفاصيل والمفضلة
const popup = byId("popup");
const content = byId("popup-content");
function openPopup(title) {
  write("popup-title", title);
  content.replaceChildren();
  popup.showModal();
}

popup.onclick = function (event) {
  if (event.target === popup) popup.close();
};

let favorites = [];
try {
  favorites = JSON.parse(localStorage.getItem("cosmos-favorites")) || [];
} catch {
  favorites = [];
}

function toggleFavorite(name) {
  if (favorites.includes(name))
    favorites = favorites.filter((item) => item !== name);
  else favorites.push(name);
  try {
    localStorage.setItem("cosmos-favorites", JSON.stringify(favorites));
  } catch {
    console.warn("Favorites will only be saved while this page is open.");
  }
}

function setupHeart(button, name) {
  button.dataset.favorite = name;
  const liked = favorites.includes(name);
  button.setAttribute("aria-pressed", liked);
  button.title = liked ? "Remove from favorites" : "Add to favorites";
  button.setAttribute("aria-label", button.title + " – " + name);
  button.querySelector("i").className = liked ? "fas fa-heart" : "far fa-heart";
  button.onclick = function (event) {
    event.stopPropagation();
    toggleFavorite(name);
    setupHeart(button, name);
  };
}

byId("favorites-button").onclick = function () {
  toggleMenu(false);
  openPopup("My favorites");
  if (favorites.length === 0)
    content.textContent =
      "Use the heart beside a planet or launch to save it here.";
  for (const name of favorites) {
    const item = document.createElement("button");
    item.className = "saved-item";
    item.textContent = name + "  ×";
    item.title = "Remove from favorites";
    item.onclick = function () {
      toggleFavorite(name);
      for (const button of document.querySelectorAll("[data-favorite]")) {
        if (button.dataset.favorite === name) setupHeart(button, name);
      }
      item.remove();
      if (!favorites.length) popup.close();
    };
    content.append(item);
  }
};

// 1. Today in Space
const dateInput = byId("apod-date-input");
const nasaKey = "DEMO_KEY"; // مفتاح ناسا التجريبي العام
let pictureRequest = 0;

function today() {
  const date = new Date();
  date.setMinutes(date.getMinutes() - date.getTimezoneOffset());
  return date.toISOString().slice(0, 10);
}

function formatDay(day, month = "short") {
  return new Date(day + "T12:00:00").toLocaleDateString("en-US", {
    month,
    day: "numeric",
    year: "numeric",
  });
}

function updateDateLabel() {
  dateInput.nextElementSibling.textContent = dateInput.value
    ? formatDay(dateInput.value)
    : "Choose a date";
}

function pictureNote(message) {
  write("apod-message", message);
  show("apod-message", Boolean(message));
}

async function nasaPicture(day) {
  const url =
    "https://api.nasa.gov/planetary/apod?api_key=" + nasaKey + "&date=" + day;
  const data = await getData(url, 6500);
  if (data.date !== day || !data.url) throw new Error("No APOD for this day");
  return data;
}

// مصدر رسمي بديل لو خدمة APOD الأساسية اتأخرت أو مفتاح التجربة وصل للحد اليومي
async function nasaArchive(day) {
  const before = new Date(day);
  before.setUTCDate(before.getUTCDate() - 1);
  const yesterday = before.toISOString().slice(0, 10);
  const url =
    "https://science.nasa.gov/wp-json/wp/v2/image-article?after=" +
    yesterday +
    "T23:59:59&before=" +
    day +
    "T23:59:59&search=APOD";
  const results = await getData(url);
  const article = results.find(
    (item) => item.slug.startsWith("apod-") && item.date.startsWith(day),
  );
  if (!article) throw new Error("APOD not published");

  const page = new DOMParser().parseFromString(
    article.content.rendered,
    "text/html",
  );
  const video = page.querySelector("iframe")?.src;
  const description =
    page.querySelector(".media-detail-hero__description")?.textContent || "";
  if (!video && !article.featured_image_url) throw new Error("No media");
  return {
    date: day,
    title:
      page.querySelector("h1")?.textContent.trim() || "NASA Astronomy Picture",
    url: video || article.featured_image_url,
    hdurl: page.querySelector('a[href*="assets.science.nasa.gov/content/"]')
      ?.href,
    media_type: video ? "video" : "image",
    explanation: description
      .trim()
      .replace(/^Explanation:\s*/i, "")
      .split(/Tomorrow.s picture:/i)[0]
      .trim(),
    copyright: page.querySelectorAll("td")[1]?.textContent.trim(),
    source: article.link,
  };
}

function renderPicture(data) {
  const image = byId("apod-image");
  const video = byId("apod-video");
  const isVideo = data.media_type === "video";
  const source =
    data.source ||
    "https://apod.nasa.gov/apod/ap" +
      data.date.slice(2).replaceAll("-", "") +
      ".html";
  write(
    "apod-date",
    "Astronomy Picture of the Day · " + formatDay(data.date, "long"),
  );
  write("apod-title", data.title);
  write("apod-date-detail", data.date);
  write("apod-date-info", data.date);
  const explanation = (data.explanation || "").trim();
  const preview = explanation.slice(0, 260).replace(/\s+\S*$/, "") + "…";
  const long = explanation.length > 300;
  write("apod-explanation", long ? preview : explanation);
  const more = byId("apod-more");
  show("apod-more", long);
  more.textContent = "Read more";
  more.setAttribute("aria-expanded", "false");
  more.onclick = function () {
    const expand = more.textContent === "Read more";
    more.textContent = expand ? "Read less" : "Read more";
    more.setAttribute("aria-expanded", expand);
    write("apod-explanation", expand ? explanation : preview);
  };
  write("apod-copyright", data.copyright || "NASA APOD");
  write("apod-media-type", isVideo ? "Video" : "Image");
  byId("picture-source").href = source;
  show("apod-image", !isVideo);
  show("picture-overlay", !isVideo);
  show("apod-video", isVideo);
  video.removeAttribute("src");
  if (isVideo) {
    video.src = data.url;
    video.title = data.title;
    return;
  }
  const saved = savedPictures.find((item) => item.date === data.date);
  image.alt = data.title;
  image.onerror = function () {
    image.onerror = null;
    if (saved && saved.url !== data.url) image.src = saved.url;
    else {
      show("apod-image", false);
      show("picture-overlay", false);
      pictureNote(
        "The image could not load. Open NASA APOD in Image Details to see the original.",
      );
    }
  };
  image.src = data.url;
  byId("open-image").onclick = function () {
    openPopup(data.title);
    const full = new Image();
    full.alt = data.title;
    full.onerror = function () {
      full.onerror = null;
      full.src = image.src;
    };
    full.src = data.hdurl || data.url;
    const link = document.createElement("a");
    link.href = full.src;
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Open original image ↗";
    content.append(full, link);
  };
}

async function loadPicture(day) {
  dateInput.max = today();
  if (!day || day < dateInput.min || day > dateInput.max) {
    pictureNote("Select a date between June 16, 1995 and today.");
    return;
  }
  const request = ++pictureRequest;
  dateInput.value = day;
  updateDateLabel();
  pictureNote("");
  setStatus("today-in-space", "Updating");
  const saved = savedPictures.find((item) => item.date === day);
  if (saved) renderPicture(saved);
  else if (!byId("apod-title").textContent) renderPicture(savedPictures[0]);
  show("apod-loading", !saved);
  try {
    // بنعرض أول رد صحيح من خدمتين تابعتين لناسا
    const data = await Promise.any([nasaPicture(day), nasaArchive(day)]);
    if (request !== pictureRequest) return;
    renderPicture(data);
    setStatus("today-in-space", "Live Data");
  } catch {
    if (request !== pictureRequest) return;
    const backup = saved || savedPictures[0];
    renderPicture(backup);
    setStatus("today-in-space", "Saved Data");
    if (!saved) {
      pictureNote(
        "No NASA response for " +
          formatDay(day) +
          ". Showing the saved picture from " +
          formatDay(backup.date) +
          ". Press Load to retry.",
      );
    }
  } finally {
    if (request === pictureRequest) show("apod-loading", false);
  }
}

dateInput.oninput = updateDateLabel;
dateInput.onkeydown = (event) => {
  if (event.key === "Enter") loadPicture(dateInput.value);
};
byId("load-date-btn").onclick = () => loadPicture(dateInput.value);
byId("today-apod-btn").onclick = () => loadPicture(today());

// 2. Launches
const launchApi =
  "https://ll.thespacedevs.com/2.3.0/launches/upcoming/?limit=10";
let schedule = [];

function launchInfo(item) {
  const date = new Date(item.net);
  const precision = item.net_precision?.name;
  const monthOnly = precision === "Month";
  const timed = ["Minute", "Hour", "Second"].includes(precision);
  return {
    name: item.name,
    status: item.status?.abbrev || "TBD",
    provider: item.launch_service_provider?.name || "To be announced",
    rocket: item.rocket?.configuration?.name || "To be announced",
    date: date.toLocaleDateString("en-US", {
      month: "short",
      day: monthOnly ? undefined : "numeric",
      year: "numeric",
      timeZone: "UTC",
    }),
    time: timed ? date.toISOString().slice(11, 16) + " UTC" : "To be confirmed",
    location: item.pad?.location?.name || item.pad?.name || "To be announced",
    country: item.pad?.country?.name || "To be confirmed",
    mission:
      item.mission?.description ||
      "Mission details have not been released yet.",
  };
}

function launchPhoto(image, item) {
  const saved = savedLaunches.find(
    (entry) => entry.image.id === item.image?.id,
  );
  const placeholder = "./assets/images/launch-placeholder.png";
  image.alt = item.rocket?.configuration?.name || item.name;
  image.title = item.image?.credit || "";
  image.onerror = function () {
    image.onerror = null;
    image.src = saved?.image.image_url || placeholder;
  };
  image.src = item.image?.image_url || placeholder;
}

function showDetails(item) {
  const info = launchInfo(item);
  openPopup(info.name);
  const picture = new Image();
  launchPhoto(picture, item);
  content.append(picture);
  const details = [
    info.date + " · " + info.time + " · " + (item.status?.name || info.status),
    info.provider + " · " + info.rocket,
    [item.pad?.name, info.location].filter(Boolean).join(" · "),
    [item.mission?.type, item.mission?.orbit?.name].filter(Boolean).join(" · "),
    info.mission,
  ];
  for (const detail of details) {
    if (!detail) continue;
    const line = document.createElement("p");
    line.textContent = detail;
    content.append(line);
  }
  if (item.image?.credit) {
    const credit = document.createElement("small");
    credit.textContent = "Photo by " + item.image.credit;
    content.append(credit);
  }
}

// زر الجرس بينزّل ميعاد الرحلة للتقويم
function addToCalendar(item) {
  const start = item.net.replace(/[-:]/g, "").slice(0, 15) + "Z";
  const name = item.name.replace(/[\r\n]/g, " ").replace(/[,;]/g, " ");
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Cosmos//Launches//EN",
    "BEGIN:VEVENT",
    "UID:" + item.id + "@cosmos",
    "DTSTAMP:" +
      new Date().toISOString().replace(/[-:]/g, "").slice(0, 15) +
      "Z",
    "DTSTART:" + start,
    "DURATION:PT1H",
    "SUMMARY:" + name,
    "BEGIN:VALARM",
    "TRIGGER:-PT15M",
    "ACTION:DISPLAY",
    "DESCRIPTION:" + name,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([calendar], { type: "text/calendar" }),
  );
  link.download = "cosmos-launch.ics";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function updateCountdown() {
  if (!schedule.length) return;
  const minutes = Math.ceil((Date.parse(schedule[0].net) - Date.now()) / 60000);
  if (minutes <= 0) {
    drawLaunches(schedule.slice(1));
    return;
  }
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  write(
    "countdown",
    days
      ? days + "d " + (hours % 24) + "h"
      : hours + "h " + (minutes % 60) + "m",
  );
  write("countdown-label", "Until scheduled launch");
}

function drawLaunches(items) {
  schedule = items.filter(
    (item) =>
      Date.parse(item.net) > Date.now() &&
      !["Success", "Failure", "Partial Failure"].includes(item.status?.abbrev),
  );
  schedule.sort((a, b) => Date.parse(a.net) - Date.parse(b.net));

  write(
    "launches-count",
    schedule.length + (schedule.length === 1 ? " Launch" : " Launches"),
  );
  write("launches-count-mobile", schedule.length);
  show("featured-launch", schedule.length > 0);
  show("list-title", schedule.length > 1);
  const grid = byId("launches-grid");
  grid.replaceChildren();
  if (!schedule.length) {
    write(
      "launch-note",
      "No upcoming flights available. Try refreshing the schedule.",
    );
    show("launch-retry", true);
    return;
  }

  const first = schedule[0];
  const info = launchInfo(first);
  for (const key in info) write("launch-" + key, info[key]);
  byId("launch-status").classList.toggle("pending", info.status !== "Go");
  launchPhoto(byId("launch-photo"), first);
  setupHeart(byId("launch-like"), first.name);
  byId("launch-details").onclick = () => showDetails(first);
  byId("launch-alarm").onclick = () => addToCalendar(first);
  show(
    "launch-alarm",
    ["Minute", "Hour", "Second"].includes(first.net_precision?.name),
  );
  updateCountdown();

  for (const item of schedule.slice(1)) {
    const card =
      byId("launch-template").content.firstElementChild.cloneNode(true);
    const fields = launchInfo(item);
    for (const element of card.querySelectorAll("[data-field]")) {
      const key = element.dataset.field;
      if (key === "status" && fields.status !== "Go")
        element.classList.add("pending");
      if (key === "photo") launchPhoto(element, item);
      else if (key === "like") setupHeart(element, item.name);
      else if (key !== "details") element.textContent = fields[key];
    }
    card.onclick = () => showDetails(item);
    grid.append(card);
  }
}

async function loadLaunches() {
  setStatus("launches", "Updating");
  show("launch-retry", false);
  write("launch-note", "Updating the schedule from SpaceDevs…");
  try {
    const data = await getData(launchApi);
    if (!data.results?.length) throw new Error("No missions");
    drawLaunches(data.results);
    if (!schedule.length) throw new Error("Schedule expired");
    setStatus("launches", "Live Data");
    write(
      "launch-note",
      "Upcoming missions from The Space Devs · All times in UTC",
    );
  } catch {
    setStatus("launches", "Saved Data");
    write(
      "launch-note",
      "Saved SpaceDevs schedule from Dec 29, 2026 · Times may change.",
    );
    drawLaunches(savedLaunches);
    show("launch-retry", true);
  }
}
byId("launch-retry").onclick = loadLaunches;
setInterval(updateCountdown, 60000);

// 3. Planets
const planetsApi = "https://solar-system-opendata-proxy.vercel.app/api/planets";
const planetCards = document.querySelectorAll(".planet-card");
let selectedPlanet = "earth";
let planets = [];

function distanceAU(planet) {
  return (planet.semimajorAxis / 149597870.7).toFixed(2);
}

function millionKm(value) {
  return (value / 1000000).toFixed(1) + "M km";
}

function moonCount(planet) {
  return planet.moonCount ?? planet.moons?.length ?? 0;
}

function scientific(value, exponent, unit) {
  const power = String(exponent)
    .split("")
    .map((n) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[n])
    .join("");
  return value.toFixed(2) + " × 10" + power + " " + unit;
}

function showPlanet(id) {
  selectedPlanet = id;
  const planet = planets.find((item) => item.englishName.toLowerCase() === id);
  const name = planet.englishName;
  const image = byId("planet-detail-image");
  image.src = "./assets/images/" + id + ".png";
  image.alt = name;
  for (const card of planetCards) {
    card.setAttribute("aria-pressed", card.dataset.planetId === id);
  }
  write("planet-detail-name", name);
  write("planet-detail-description", planet.description);
  write("planet-distance", millionKm(planet.semimajorAxis));
  write(
    "planet-radius",
    Math.round(planet.meanRadius).toLocaleString("en-US") + " km",
  );
  write(
    "planet-mass",
    scientific(planet.mass.massValue, planet.mass.massExponent, "kg"),
  );
  write("planet-density", planet.density.toFixed(2) + " g/cm³");
  write(
    "planet-orbital-period",
    planet.sideralOrbit.toLocaleString("en-US") + " days",
  );
  write(
    "planet-rotation",
    Math.abs(planet.sideralRotation).toFixed(2) + " hours",
  );
  write("planet-moons", moonCount(planet));
  write("planet-gravity", planet.gravity.toFixed(2) + " m/s²");
  write("planet-discoverer", planet.discoveredBy || "Known since antiquity");
  write("planet-discovery-date", planet.discoveryDate || "Ancient");
  write("planet-body-type", planet.bodyType);
  write(
    "planet-volume",
    scientific(planet.vol.volValue, planet.vol.volExponent, "km³"),
  );
  write("planet-perihelion", millionKm(planet.perihelion));
  write("planet-aphelion", millionKm(planet.aphelion));
  write("planet-eccentricity", planet.eccentricity);
  write("planet-inclination", planet.inclination.toFixed(2) + "°");
  write("planet-axial-tilt", planet.axialTilt.toFixed(2) + "°");
  write(
    "planet-temp",
    planet.avgTemp
      ? Math.round(planet.avgTemp - 273.15) + " °C"
      : "Unavailable",
  );
  write("planet-escape", (planet.escape / 1000).toFixed(2) + " km/s");
  setupHeart(byId("planet-like"), name);
  byId("planet-learn").href = "https://science.nasa.gov/" + id + "/";

  const facts = document.querySelectorAll("#planet-facts span");
  facts[0].textContent =
    "Planet " + (planets.indexOf(planet) + 1) + " from the Sun";
  facts[1].textContent = planet.type + " planet";
  facts[2].textContent = "Average distance of " + distanceAU(planet) + " AU";
  facts[3].textContent =
    planet.sideralRotation < 0
      ? "Rotates from east to west"
      : "Rotates from west to east";
}

function drawPlanets(data) {
  planets = data.sort((a, b) => a.semimajorAxis - b.semimajorAxis);
  const table = byId("planet-comparison-tbody");
  table.replaceChildren();
  const earth = planets.find((planet) => planet.englishName === "Earth");

  for (const card of planetCards) {
    const id = card.dataset.planetId;
    const planet = planets.find(
      (item) => item.englishName.toLowerCase() === id,
    );
    card.querySelector("p").textContent = distanceAU(planet) + " AU";
    card.onclick = function () {
      showPlanet(id);
      if (innerWidth < 768)
        byId("planet-info").scrollIntoView({ behavior: "smooth" });
    };

    const row = byId("row-template").content.firstElementChild.cloneNode(true);
    const cells = row.cells;
    const mass =
      (planet.mass.massValue / earth.mass.massValue) *
      10 ** (planet.mass.massExponent - earth.mass.massExponent);
    cells[0].querySelector("span").textContent = planet.englishName;
    cells[0].querySelector("div div").style.backgroundColor =
      card.style.getPropertyValue("--planet-color");
    cells[1].textContent = distanceAU(planet);
    cells[2].textContent = Math.round(planet.meanRadius * 2).toLocaleString(
      "en-US",
    );
    cells[3].textContent = Number(mass.toFixed(3));
    cells[4].textContent =
      Math.round(planet.sideralOrbit).toLocaleString("en-US") + " days";
    cells[5].textContent = moonCount(planet);
    cells[6].firstElementChild.textContent = planet.type;
    cells[6].firstElementChild.className = "tag " + planet.type.split(" ")[0];
    row.onclick = function () {
      showPlanet(id);
      byId("planet-info").scrollIntoView({ behavior: "smooth" });
    };
    table.append(row);
  }
  showPlanet(selectedPlanet);
}

async function loadPlanets() {
  setStatus("planets", "Updating");
  show("planet-retry", false);
  write("planet-note", "Checking Solar System OpenData…");
  try {
    const data = await getData(planetsApi);
    const list = data.bodies.filter((body) => body.isPlanet);
    if (list.length !== 8) throw new Error("Incomplete data");
    drawPlanets(list);
    setStatus("planets", "Live Data");
    write(
      "planet-note",
      "Discover the planets, moons, and celestial bodies in our cosmic neighborhood",
    );
  } catch {
    drawPlanets(savedPlanets);
    setStatus("planets", "Saved Data");
    write(
      "planet-note",
      "Using a saved copy of Solar System OpenData from Dec 29, 2026.",
    );
    show("planet-retry", true);
  }
}
byId("planet-retry").onclick = loadPlanets;

// تشغيل التطبيق وإظهار البيانات المحفوظة لحد ما يكتمل التحميل
changeSection();
drawLaunches(savedLaunches);
drawPlanets(savedPlanets);
loadPicture(today());
loadLaunches();
loadPlanets();
