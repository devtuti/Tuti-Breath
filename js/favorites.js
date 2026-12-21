const FAVORITES_KEY = "tutibreath_favorites";
function getFavorites() { try { return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]"); } catch (e) { return []; } }
function isFavorite(id) { return getFavorites().includes(id); }
function toggleFavorite(id) {
  let list = getFavorites();
  list = list.includes(id) ? list.filter(x => x !== id) : [...list, id];
  try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(list)); } catch (e) {}
  if (typeof refreshCounts === "function") refreshCounts();
  document.dispatchEvent(new CustomEvent("tb:favchange"));
  return list.includes(id);
}
function favoriteCount() { return getFavorites().length; }
