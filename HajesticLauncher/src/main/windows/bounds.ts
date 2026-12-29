const MIN_VISIBLE_PX = 64;

export function isOnSomeDisplay(bounds, displays) {
  for (const display of displays) {
    const overlapX = Math.min(bounds.x + bounds.width, display.x + display.width) - Math.max(bounds.x, display.x);
    const overlapY = Math.min(bounds.y + bounds.height, display.y + display.height) - Math.max(bounds.y, display.y);
    if (overlapX >= MIN_VISIBLE_PX && overlapY >= MIN_VISIBLE_PX) {
      return true;
    }
  }
  return false;
}

export function clampToMinSize(size, min) {
  return {
    width: Math.max(size.width, min.minWidth ?? 0),
    height: Math.max(size.height, min.minHeight ?? 0)
  };
}
