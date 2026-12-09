import { highlightSearchTerm } from "./highlight-search-term.js";

document.addEventListener("DOMContentLoaded", function () {
  const input = document.getElementById("bibsearch");
  const results = document.getElementById("publication-results");
  const entrySelector = results ? "#publication-results .bibliography > li" : ".bibliography > li";
  const entries = document.querySelectorAll(entrySelector);
  const badges = document.querySelectorAll("button[data-venue-filter]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let venueAnimation;
  let venue = null;

  // actual bibsearch logic
  const filterItems = (searchTerm) => {
    document.querySelectorAll(".bibliography, .unloaded").forEach((element) => element.classList.remove("unloaded"));

    // highlight-search-term
    if (CSS.highlights) {
      const nonMatchingElements = highlightSearchTerm({ search: searchTerm, selector: entrySelector }) ?? [];
      nonMatchingElements.forEach((element) => {
        element.classList.add("unloaded");
      });
    } else {
      // Simply add unloaded class to all non-matching items if Browser does not support CSS highlights
      entries.forEach((element) => {
        const text = element.innerText.toLowerCase();
        if (text.indexOf(searchTerm) == -1) {
          element.classList.add("unloaded");
        }
      });
    }

    if (venue) {
      entries.forEach((entry) => {
        const category = entry.querySelector("[data-venue-filter]")?.dataset.venueFilter ?? "other";
        if (category !== venue) entry.classList.add("unloaded");
      });
    }

    document.querySelectorAll("h2.bibliography").forEach(function (element) {
      let iterator = element.nextElementSibling; // get next sibling element after h2, which can be h3 or ol
      let hideFirstGroupingElement = true;
      // iterate until next group element (h2), which is already selected by the querySelectorAll(-).forEach(-)
      while (iterator && iterator.tagName !== "H2") {
        if (iterator.tagName === "OL") {
          const ol = iterator;
          const unloadedSiblings = ol.querySelectorAll(":scope > li.unloaded");
          const totalSiblings = ol.querySelectorAll(":scope > li");

          if (unloadedSiblings.length === totalSiblings.length) {
            if (ol.previousElementSibling?.matches("h2.bibliography, h3.bibliography")) {
              ol.previousElementSibling.classList.add("unloaded");
            }
            ol.classList.add("unloaded"); // Add the '.unloaded' class to the OL itself
          } else {
            hideFirstGroupingElement = false; // there is at least some visible entry, don't hide the first grouping element
          }
        }
        iterator = iterator.nextElementSibling;
      }
      // Add unloaded class to first grouping element (e.g. year) if no item left in this group
      if (hideFirstGroupingElement) {
        element.classList.add("unloaded");
      }
    });
  };

  const updateInputField = () => {
    const hashValue = decodeURIComponent(window.location.hash.substring(1)); // Remove the '#' character
    input.value = hashValue;
    filterItems(hashValue.toLowerCase());
  };

  // Sensitive search. Only start searching if there's been no input for 300 ms
  let timeoutId;
  input.addEventListener("input", function () {
    clearTimeout(timeoutId); // Clear the previous timeout
    const searchTerm = this.value.toLowerCase();
    timeoutId = setTimeout(() => filterItems(searchTerm), 300);
  });

  badges.forEach((badge) => {
    badge.addEventListener("click", () => {
      clearTimeout(timeoutId);
      const category = badge.dataset.venueFilter;
      venue = venue === category ? null : category;
      badges.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.venueFilter === venue)));
      filterItems(input.value.toLowerCase());
      venueAnimation?.cancel();
      if (!reducedMotion.matches && results?.animate) {
        venueAnimation = results.animate(
          [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 280, easing: "ease-out" }
        );
      }
      if (document.activeElement.closest(".unloaded")) {
        document.querySelector(".venue-key [aria-pressed='true']")?.focus();
      }
    });
  });

  window.addEventListener("hashchange", updateInputField); // Update the filter when the hash changes

  updateInputField(); // Update filter when page loads
});
