const dialog = document.querySelector("[data-video-dialog]");
const video = dialog?.querySelector("video");

document.querySelector("[data-video-open]")?.addEventListener("click", () => {
  if (!dialog?.showModal) return;
  dialog.showModal();
  video?.play().catch(() => {});
});

dialog?.querySelector("[data-video-close]")?.addEventListener("click", () => {
  video?.pause();
  dialog.close();
});

dialog?.addEventListener("click", (event) => {
  if (event.target !== dialog) return;
  video?.pause();
  dialog.close();
});

dialog?.addEventListener("close", () => {
  video?.pause();
  if (video) video.currentTime = 0;
});
