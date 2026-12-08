export function isInstalledDisplay(windowObject = window) {
  return windowObject.navigator?.standalone === true
    || windowObject.matchMedia?.('(display-mode: standalone)').matches === true;
}
