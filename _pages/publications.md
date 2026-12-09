---
layout: page
permalink: /publications/
title: publications
description: the entire collection of papers from AISA
nav: true
nav_order: 2
---

<div class="publications venue-key" role="group" aria-labelledby="venue-filter-title">
  <span class="venue-key-title" id="venue-filter-title">Filter by category</span>
  <ol class="bibliography venue-legend">
    <li><div class="abbr"><button type="button" class="badge rounded venue-badge venue-hardware-top" data-venue-filter="hardware-top" aria-pressed="false">Hardware</button></div></li>
    <li><div class="abbr"><button type="button" class="badge rounded venue-badge venue-software-top" data-venue-filter="software-top" aria-pressed="false">Software</button></div></li>
    <li><div class="abbr"><button type="button" class="badge rounded venue-badge venue-cross-layer" data-venue-filter="cross-layer" aria-pressed="false">Cross-layer</button></div></li>
    <li><div class="abbr"><button type="button" class="badge rounded venue-badge venue-journal" data-venue-filter="journal" aria-pressed="false">Journal</button></div></li>
    <li><div class="abbr"><button type="button" class="badge rounded venue-badge venue-short-form" data-venue-filter="short-form" aria-pressed="false">Workshop / Poster</button></div></li>
    <li><div class="abbr"><button type="button" class="badge rounded venue-badge venue-other" data-venue-filter="other" aria-pressed="false">Other</button></div></li>
  </ol>
</div>

<div class="publications" id="publication-results">
{% bibliography --query @inproceedings %}
</div>

<div class="publication-search-bottom">
  {% include bib_search.liquid %}
</div>
