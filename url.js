function instagramOrigin(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.port && !url.username && !url.password &&
      ["instagram.com", "www.instagram.com"].includes(url.hostname);
  } catch { return false; }
}

function reelUrl(value) {
  if (!instagramOrigin(value)) return null;
  const url = new URL(value);
  return /^\/(?:[A-Za-z0-9._]+\/)?reels?\/[A-Za-z0-9_-]{6,}\/?$/.test(url.pathname)
    ? url.href : null;
}