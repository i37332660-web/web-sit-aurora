export async function crossFade(opts) {
  const { oldWindow, newWindow, overlapMs = 120 } = opts;
  if (!newWindow.isVisible()) {
    newWindow.showInactive();
  }
  await new Promise((resolve) => {
    setTimeout(resolve, overlapMs);
  });
  if (oldWindow && !oldWindow.isDestroyed()) {
    oldWindow.close();
  }
  if (!newWindow.isDestroyed()) {
    newWindow.focus();
  }
}
