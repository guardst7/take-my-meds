export async function checkForUpdate(navigatorObject, knownRegistration = null) {
  if (!navigatorObject?.onLine) return { state: 'offline' };
  try {
    const registration = knownRegistration
      || await navigatorObject.serviceWorker?.getRegistration();
    if (!registration) return { state: 'missing' };
    await registration.update();
    return {
      state: registration.waiting ? 'ready' : registration.installing ? 'installing' : 'none',
      registration,
    };
  } catch {
    return { state: navigatorObject.onLine ? 'failed' : 'offline' };
  }
}
