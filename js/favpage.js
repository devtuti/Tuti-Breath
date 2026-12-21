/* страница «Избранное» */
(function () {
  function render() {
    const list = PRODUCTS.filter(p => isFavorite(p.id));
    renderGrid($("#favGrid"), list);
    $("#favEmpty").hidden = list.length > 0;
    $("#favActions").hidden = list.length === 0;
  }
  document.addEventListener("tb:favchange", () => setTimeout(render, 120));
  $("#favAll").onclick = () => {
    const list = PRODUCTS.filter(p => isFavorite(p.id));
    list.forEach(p => cartAdd(p.id, curSize(p).label, 1));
    toast(`Добавлено в список: ${list.length}`); openCart();
  };
  render();
})();
