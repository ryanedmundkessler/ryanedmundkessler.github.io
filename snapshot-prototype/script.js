(function () {
  "use strict";

  const snapshots = Array.from(document.querySelectorAll(".snapshot"));
  const button = document.getElementById("new-snapshot");
  const announcement = document.getElementById("snapshot-announcement");

  if (!snapshots.length || !button) return;

  const requested = new URLSearchParams(window.location.search).get("snapshot");
  const requestedIndex = snapshots.findIndex((snapshot) => snapshot.dataset.snapshot === requested);
  let current = requestedIndex >= 0 ? requestedIndex : 0;

  function showSnapshot(index, announce) {
    snapshots.forEach((snapshot, snapshotIndex) => {
      snapshot.hidden = snapshotIndex !== index;
      if (snapshotIndex !== index) {
        const details = snapshot.querySelector("details");
        if (details) details.open = false;
      }
    });

    current = index;
    if (announce) {
      const title = snapshots[index].querySelector("h3").textContent.trim();
      announcement.textContent = `Now showing: ${title}`;
    }
  }

  button.addEventListener("click", function () {
    const next = (current + 1) % snapshots.length;
    showSnapshot(next, true);
  });

  showSnapshot(current, false);
})();
