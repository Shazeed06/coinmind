// Calculator inputs for "Share" links.
//
// Figures such as income are kept out of the page address while someone types,
// because analytics and ad scripts can read the address. They are added only to
// a link the visitor chooses to share, after a "#", which browsers do not send
// to any server.

let shared: { path: string; params: string } | null = null;

/** Remember the current inputs so the Share button can build a link. */
export function setShareState(params: URLSearchParams): void {
  shared = { path: window.location.pathname, params: params.toString() };
}

/** Link to this page, with the current inputs if this calculator shares them. */
export function getShareUrl(): string {
  const { origin, pathname } = window.location;
  const state = shared && shared.path === pathname && shared.params ? `#${shared.params}` : "";
  return `${origin}${pathname}${state}`;
}

/**
 * Read inputs from a shared link, then remove them from the address. Older links
 * carry them after a "?". Anything else there, such as campaign tags, is kept.
 */
export function takeSharedInputs(keys: string[]): URLSearchParams {
  const { pathname, search, hash } = window.location;
  const query = new URLSearchParams(search);
  const fromHash = hash.includes("=") ? new URLSearchParams(hash.slice(1)) : null;
  const found = new URLSearchParams();

  for (const key of keys) {
    const value = fromHash?.get(key) ?? query.get(key);
    if (value !== null) found.set(key, value);
    query.delete(key);
  }

  if (found.toString()) {
    const rest = query.toString();
    window.history.replaceState(null, "", `${pathname}${rest ? `?${rest}` : ""}${fromHash ? "" : hash}`);
  }
  return found;
}
