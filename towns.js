const filter = document.querySelector(".town-filter");
const search = filter.querySelector("input");
const statusMessage = filter.querySelector('[role="status"]');
const list = document.getElementById("town-list");
const towns = Array.from(list.children);

function normalizeTown(value) {
  return value.toLowerCase().replace(/[\s-]+/g, "");
}

function filterTowns() {
  const query = normalizeTown(search.value);
  const matches = towns.filter(town => {
    town.hidden = !normalizeTown(town.textContent).includes(query);
    return !town.hidden;
  });
  list.hidden = matches.length === 0;

  if (!query) {
    statusMessage.textContent = "Showing all " + towns.length + " towns in this list.";
  } else if (!matches.length) {
    statusMessage.textContent = "No match in this list. We serve all of Bergen County.";
  } else if (matches.length === 1) {
    statusMessage.textContent = "One match in this list: " + matches[0].textContent + ".";
  } else {
    statusMessage.textContent = matches.length + " matching towns.";
  }
}

function clearSearch() {
  search.value = "";
  filterTowns();
  search.focus();
}

filter.hidden = false;
filter.querySelector("button").addEventListener("click", clearSearch);
search.addEventListener("input", filterTowns);
search.addEventListener("keydown", event => {
  if (event.key === "Escape" && search.value) {
    event.preventDefault();
    clearSearch();
  }
});
window.addEventListener("pageshow", filterTowns);
