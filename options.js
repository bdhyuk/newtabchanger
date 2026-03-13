const DEFAULT_URL = "https://www.google.com";

const urlInput = document.getElementById("url");
const saveBtn = document.getElementById("save");
const resetBtn = document.getElementById("reset");
const statusEl = document.getElementById("status");

function showStatus(message, type) {
  statusEl.textContent = message;
  statusEl.className = "status " + type;
  setTimeout(() => {
    statusEl.className = "status";
  }, 3000);
}

function normalizeUrl(string) {
  string = string.trim();
  if (!string) return "";
  if (!/^https?:\/\//i.test(string)) {
    string = "https://" + string;
  }
  return string;
}

function isValidUrl(string) {
  try {
    const url = new URL(string);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

// 저장된 URL 불러오기
chrome.storage.sync.get(["redirectUrl"], (result) => {
  urlInput.value = result.redirectUrl || DEFAULT_URL;
});

// 저장
saveBtn.addEventListener("click", () => {
  const url = normalizeUrl(urlInput.value);

  if (!url) {
    showStatus("URL을 입력해주세요.", "error");
    return;
  }

  if (!isValidUrl(url)) {
    showStatus("올바른 URL을 입력해주세요.", "error");
    return;
  }

  urlInput.value = url;
  chrome.storage.sync.set({ redirectUrl: url }, () => {
    showStatus("저장되었습니다!", "success");
  });
});

// 초기화
resetBtn.addEventListener("click", () => {
  urlInput.value = DEFAULT_URL;
  chrome.storage.sync.set({ redirectUrl: DEFAULT_URL }, () => {
    showStatus("기본값으로 초기화되었습니다.", "success");
  });
});
