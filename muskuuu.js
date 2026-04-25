function openLotus() {
  const lotus = document.getElementById("lotus");

  // show lotus
  lotus.classList.remove("hidden");

  // small delay for smooth start
  setTimeout(() => {
    lotus.classList.add("open");
  }, 100);
}