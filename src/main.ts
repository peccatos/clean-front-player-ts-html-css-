type Provider = "google" | "apple" | "url" | "local";

interface Track {
  title: string;
  url: string;
  source: Provider;
}

interface AppState {
  currentTrackIndex: number;
  activeProvider: Provider;
}

const Assets = {
  apple: `
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="26" height="26" rx="13" fill="white"/>
      <path d="M17.65 10.7726C17.5716 10.8356 16.1878 11.6434 16.1878 13.4396C16.1878 15.5172 17.9486 16.2522 18.0014 16.2704C17.9932 16.3152 17.7216 17.277 17.073 18.257C16.4946 19.1194 15.8905 19.9804 14.9716 19.9804C14.0527 19.9804 13.8162 19.4274 12.7554 19.4274C11.7216 19.4274 11.3541 19.9986 10.5135 19.9986C9.67297 19.9986 9.08649 19.2006 8.41216 18.2206C7.63108 17.0698 7 15.282 7 13.5852C7 10.8636 8.70811 9.4202 10.3892 9.4202C11.2824 9.4202 12.027 10.0278 12.5878 10.0278C13.1216 10.0278 13.9541 9.3838 14.9703 9.3838C15.3554 9.3838 16.7392 9.4202 17.65 10.7726ZM14.4878 8.2316C14.9081 7.715 15.2054 6.9982 15.2054 6.2814C15.2054 6.182 15.1973 6.0812 15.1797 6C14.4959 6.0266 13.6824 6.4718 13.1919 7.0612C12.8068 7.5148 12.4473 8.2316 12.4473 8.9582C12.4473 9.0674 12.4649 9.1766 12.473 9.2116C12.5162 9.22 12.5865 9.2298 12.6568 9.2298C13.2703 9.2298 14.0419 8.8042 14.4878 8.2316Z" fill="black"/>
    </svg>
  `,
  google: `
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="26" height="26" rx="13" fill="white"/>
      <g clip-path="url(#clip0_55_21)">
        <path d="M18.28 13.125C18.28 12.735 18.245 12.36 18.18 12H13V14.13H15.96C15.83 14.815 15.44 15.395 14.855 15.785V17.17H16.64C17.68 16.21 18.28 14.8 18.28 13.125Z" fill="black"/>
        <path d="M12.9998 18.5C14.4848 18.5 15.7298 18.01 16.6398 17.17L14.8548 15.785C14.3648 16.115 13.7398 16.315 12.9998 16.315C11.5698 16.315 10.3548 15.35 9.91984 14.05H8.08984V15.47C8.99484 17.265 10.8498 18.5 12.9998 18.5Z" fill="black"/>
        <path d="M9.92 14.0449C9.81 13.7149 9.745 13.3649 9.745 12.9999C9.745 12.6349 9.81 12.2849 9.92 11.9549V10.5349H8.09C7.715 11.2749 7.5 12.1099 7.5 12.9999C7.5 13.8899 7.715 14.7249 8.09 15.4649L9.515 14.3549L9.92 14.0449Z" fill="black"/>
        <path d="M12.9998 9.69C13.8098 9.69 14.5298 9.97 15.1048 10.51L16.6798 8.935C15.7248 8.045 14.4848 7.5 12.9998 7.5C10.8498 7.5 8.99484 8.735 8.08984 10.535L9.91984 11.955C10.3548 10.655 11.5698 9.69 12.9998 9.69Z" fill="black"/>
      </g>
      <defs>
        <clipPath id="clip0_55_21">
          <rect width="12" height="12" fill="white" transform="translate(7 7)"/>
        </clipPath>
      </defs>
    </svg>
  `,
  attach: `
    <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="26" height="26" rx="13" fill="white"/>
      <g clip-path="url(#clip0_55_22)">
        <mask id="mask0_55_22" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="4" y="4" width="18" height="18">
          <path d="M21.4815 12.9962L13 4.51465L4.51849 12.9962L13 21.4777L21.4815 12.9962Z" fill="#D9D9D9"/>
        </mask>
        <g mask="url(#mask0_55_22)">
          <path d="M13.7174 16.2889C13.1434 16.8629 12.4553 17.1517 11.6531 17.155C10.851 17.1585 10.164 16.8743 9.59219 16.3025C9.01816 15.7285 8.7323 15.0398 8.7346 14.2365C8.73682 13.4332 9.02498 12.7445 9.59901 12.1705L12.7762 8.99331C13.184 8.58555 13.6722 8.38055 14.2408 8.37832C14.8093 8.37601 15.2975 8.57875 15.7053 8.98651C16.113 9.39427 16.3158 9.88246 16.3135 10.4511C16.3113 11.0197 16.1063 11.5079 15.6985 11.9156L12.6912 14.9229C12.452 15.1621 12.1643 15.2829 11.8281 15.2851C11.492 15.2874 11.2043 15.1689 10.9651 14.9297C10.7259 14.6905 10.6057 14.4023 10.6045 14.065C10.6034 13.7277 10.7236 13.4383 10.9651 13.1968L14.0674 10.0944L14.5975 10.6244L11.4951 13.7268C11.4004 13.8215 11.3524 13.9331 11.3513 14.0616C11.3502 14.19 11.397 14.3016 11.4917 14.3963C11.5864 14.491 11.6979 14.5377 11.8264 14.5366C11.9548 14.5355 12.0664 14.4876 12.1611 14.3929L15.1718 11.3822C15.4291 11.1176 15.5593 10.8057 15.5622 10.4467C15.5652 10.0876 15.4361 9.77759 15.1752 9.51661C14.9142 9.25568 14.6028 9.12633 14.2408 9.12857C13.8787 9.13088 13.5672 9.26249 13.3063 9.52341L10.1291 12.7006C9.69821 13.1242 9.48252 13.6353 9.48214 14.2337C9.48166 14.8323 9.69504 15.3452 10.1223 15.7724C10.5437 16.1938 11.0512 16.4018 11.645 16.3966C12.2387 16.3914 12.7528 16.1788 13.1873 15.7589L16.4596 12.4866L16.9897 13.0166L13.7174 16.2889Z" fill="black"/>
        </g>
      </g>
      <defs>
        <clipPath id="clip0_55_22">
          <rect width="12" height="12" fill="white" transform="translate(13 4.51465) rotate(45)"/>
        </clipPath>
      </defs>
    </svg>
  `
} as const;

const tracks: Track[] = [
  {
    title: "Название",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    source: "apple"
  },
  {
    title: "Track 2",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    source: "google"
  }
];

const state: AppState = {
  currentTrackIndex: 0,
  activeProvider: tracks[0]?.source ?? "local"
};

const audio = new Audio();
audio.preload = "metadata";

function getRequiredElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);

  if (!element) {
    throw new Error(`Missing element: ${id}`);
  }

  return element as T;
}

function getRequiredQuery<T extends Element>(selector: string): T {
  const element = document.querySelector(selector);

  if (!element) {
    throw new Error(`Missing element: ${selector}`);
  }

  return element as T;
}

const ui = {
  googleBtn: getRequiredElement<HTMLButtonElement>("googleBtn"),
  appleBtn: getRequiredElement<HTMLButtonElement>("appleBtn"),
  attachBtn: getRequiredElement<HTMLButtonElement>("attachBtn"),
  closeBtn: getRequiredElement<HTMLButtonElement>("closeBtn"),
  prevBtn: getRequiredElement<HTMLButtonElement>("prevBtn"),
  playBtn: getRequiredElement<HTMLButtonElement>("playBtn"),
  nextBtn: getRequiredElement<HTMLButtonElement>("nextBtn"),
  sourceLabel: getRequiredElement<HTMLDivElement>("sourceLabel"),
  trackTitle: getRequiredElement<HTMLDivElement>("trackTitle"),
  timeLabel: getRequiredElement<HTMLDivElement>("timeLabel"),
  urlInput: getRequiredElement<HTMLInputElement>("urlInput"),
  playerCard: getRequiredQuery<HTMLElement>(".player-card")
};

ui.googleBtn.innerHTML = Assets.google;
ui.appleBtn.innerHTML = Assets.apple;
ui.attachBtn.innerHTML = Assets.attach;

const holdState = {
  seekInterval: null as number | null,
  holdTimeout: null as number | null,
  holdStarted: false,
  holdTarget: null as "prev" | "next" | null
};

const HOLD_DELAY_MS = 220;
const SEEK_STEP_SECONDS = 2;
const SEEK_INTERVAL_MS = 100;

function providerName(provider: Provider): string {
  switch (provider) {
    case "apple":
      return "Apple Music";
    case "google":
      return "Google";
    case "url":
      return "URL";
    case "local":
      return "Local";
  }
}

function currentTrack(): Track | undefined {
  return tracks[state.currentTrackIndex];
}

function formatRemainingTime(): string {
  if (!Number.isFinite(audio.duration) || audio.duration <= 0) {
    return "-0:00";
  }

  const remaining = Math.max(0, Math.floor(audio.duration - audio.currentTime));
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;

  return `-${minutes}:${String(seconds).padStart(2, "0")}`;
}

function renderProviders(): void {
  ui.googleBtn.classList.toggle("provider-btn--active", state.activeProvider === "google");
  ui.appleBtn.classList.toggle("provider-btn--active", state.activeProvider === "apple");
}

function renderPlayButton(): void {
  ui.playBtn.textContent = audio.paused ? "▶" : "❚❚";
}

function renderMeta(): void {
  const track = currentTrack();
  ui.trackTitle.textContent = track?.title ?? "Название";
  ui.sourceLabel.textContent = providerName(state.activeProvider);
}

function renderTime(): void {
  ui.timeLabel.textContent = formatRemainingTime();
}

function renderAll(): void {
  renderProviders();
  renderPlayButton();
  renderMeta();
  renderTime();
}

function loadTrack(index: number): void {
  const track = tracks[index];

  if (!track) {
    return;
  }

  state.currentTrackIndex = index;
  state.activeProvider = track.source;
  audio.src = track.url;
  audio.load();
  renderAll();
}

async function playCurrentTrack(): Promise<void> {
  try {
    await audio.play();
    renderPlayButton();
  } catch {
    renderPlayButton();
  }
}

function togglePlayPause(): void {
  if (!audio.src) {
    return;
  }

  if (audio.paused) {
    void playCurrentTrack();
    return;
  }

  audio.pause();
  renderPlayButton();
}

function goToPreviousTrack(): void {
  if (tracks.length === 0) {
    return;
  }

  state.currentTrackIndex =
    (state.currentTrackIndex - 1 + tracks.length) % tracks.length;

  loadTrack(state.currentTrackIndex);
  void playCurrentTrack();
}

function goToNextTrack(): void {
  if (tracks.length === 0) {
    return;
  }

  state.currentTrackIndex = (state.currentTrackIndex + 1) % tracks.length;

  loadTrack(state.currentTrackIndex);
  void playCurrentTrack();
}

function seekBy(deltaSeconds: number): void {
  if (!Number.isFinite(audio.duration)) {
    return;
  }

  const nextTime = Math.max(
    0,
    Math.min(audio.currentTime + deltaSeconds, audio.duration)
  );

  audio.currentTime = nextTime;
  renderTime();
}

function stopHold(): void {
  if (holdState.seekInterval !== null) {
    window.clearInterval(holdState.seekInterval);
    holdState.seekInterval = null;
  }

  if (holdState.holdTimeout !== null) {
    window.clearTimeout(holdState.holdTimeout);
    holdState.holdTimeout = null;
  }

  holdState.holdStarted = false;
  holdState.holdTarget = null;
}

function startHold(target: "prev" | "next"): void {
  stopHold();
  holdState.holdTarget = target;

  holdState.holdTimeout = window.setTimeout(() => {
    holdState.holdStarted = true;

    holdState.seekInterval = window.setInterval(() => {
      seekBy(target === "prev" ? -SEEK_STEP_SECONDS : SEEK_STEP_SECONDS);
    }, SEEK_INTERVAL_MS);
  }, HOLD_DELAY_MS);
}

function endHold(target: "prev" | "next"): void {
  const wasHold = holdState.holdStarted;
  const sameTarget = holdState.holdTarget === target;

  stopHold();

  if (!sameTarget || wasHold) {
    return;
  }

  if (target === "prev") {
    goToPreviousTrack();
    return;
  }

  goToNextTrack();
}

function bindHold(button: HTMLElement, target: "prev" | "next"): void {
  button.addEventListener("mousedown", (event) => {
    event.preventDefault();
    startHold(target);
  });

  button.addEventListener("mouseup", (event) => {
    event.preventDefault();
    endHold(target);
  });

  button.addEventListener("mouseleave", () => {
    if (holdState.holdTarget === target) {
      stopHold();
    }
  });

  button.addEventListener(
    "touchstart",
    (event) => {
      event.preventDefault();
      startHold(target);
    },
    { passive: false }
  );

  button.addEventListener(
    "touchend",
    (event) => {
      event.preventDefault();
      endHold(target);
    },
    { passive: false }
  );

  button.addEventListener("touchcancel", () => {
    if (holdState.holdTarget === target) {
      stopHold();
    }
  });
}

function addUrlTrack(): void {
  const value = ui.urlInput.value.trim();

  if (!/^https?:\/\//i.test(value)) {
    return;
  }

  tracks.push({
    title: "Название",
    url: value,
    source: "url"
  });

  state.currentTrackIndex = tracks.length - 1;
  loadTrack(state.currentTrackIndex);
  ui.urlInput.value = "";
  void playCurrentTrack();
}

function activateProvider(provider: "google" | "apple"): void {
  state.activeProvider = provider;

  const matchIndex = tracks.findIndex((track) => track.source === provider);

  if (matchIndex >= 0) {
    loadTrack(matchIndex);
    return;
  }

  renderAll();
}

function softenCard(): void {
  ui.playerCard.style.opacity = "0.55";
}

function bindEvents(): void {
  ui.playBtn.addEventListener("click", togglePlayPause);
  ui.googleBtn.addEventListener("click", () => activateProvider("google"));
  ui.appleBtn.addEventListener("click", () => activateProvider("apple"));
  ui.attachBtn.addEventListener("click", addUrlTrack);
  ui.closeBtn.addEventListener("click", softenCard);

  ui.urlInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      addUrlTrack();
    }
  });

  audio.addEventListener("timeupdate", renderTime);
  audio.addEventListener("loadedmetadata", renderTime);
  audio.addEventListener("play", renderPlayButton);
  audio.addEventListener("pause", renderPlayButton);
  audio.addEventListener("ended", goToNextTrack);

  document.addEventListener("mouseup", stopHold);
  document.addEventListener("touchend", stopHold);
  document.addEventListener("touchcancel", stopHold);

  bindHold(ui.prevBtn, "prev");
  bindHold(ui.nextBtn, "next");
}

function init(): void {
  bindEvents();
  loadTrack(0);
}

init();
