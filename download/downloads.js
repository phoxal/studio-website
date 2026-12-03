const releaseStatus = document.getElementById("release-status");
const releasePanel = document.getElementById("release");

async function showRelease() {
  const response = await fetch("release.json");
  if (!response.ok) throw new Error("Release information unavailable");

  const release = await response.json();
  if (release === null) {
    releaseStatus.textContent = "The first macOS build will appear here when it’s published.";
    return;
  }

  document.getElementById("version").textContent = release.tag;
  document.getElementById("published").textContent = new Intl.DateTimeFormat("en", {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(release.published));
  const sizeInMegabytes = release.asset.size / 1_000_000;
  document.getElementById("size").textContent = new Intl.NumberFormat("en", {
    style: "unit",
    unit: "megabyte",
    unitDisplay: "short",
    maximumFractionDigits: 1,
  }).format(sizeInMegabytes);
  document.getElementById("download").href = release.asset.url;
  document.getElementById("release-notes").href = release.url;
  document.getElementById("alpha-install").hidden = !release.tag.includes("-alpha.");
  if (release.asset.sha256) {
    document.getElementById("digest").textContent = release.asset.sha256;
    document.getElementById("integrity").hidden = false;
  }
  releasePanel.hidden = false;
  releaseStatus.hidden = true;
}

releaseStatus.textContent = "Checking for a published build…";
releaseStatus.hidden = false;
showRelease().catch(() => {
  releaseStatus.textContent = "Download information is unavailable. Check GitHub Releases for published builds.";
});
