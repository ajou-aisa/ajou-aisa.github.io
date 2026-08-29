---
layout: page
permalink: /publications/
title: publications
description: the entire collection of papers from AISA
nav: true
nav_order: 2
---

<div class="publications venue-key" aria-label="Publication venue color legend">
  <span class="venue-key-title">Venue Categories</span>
  <ol class="bibliography venue-legend">
    <li><div class="abbr"><abbr class="badge rounded venue-badge venue-hardware-top">Hardware</abbr></div></li>
    <li><div class="abbr"><abbr class="badge rounded venue-badge venue-software-top">Software</abbr></div></li>
    <li><div class="abbr"><abbr class="badge rounded venue-badge venue-cross-layer">Cross-layer</abbr></div></li>
    <li><div class="abbr"><abbr class="badge rounded venue-badge venue-journal">Journal</abbr></div></li>
    <li><div class="abbr"><abbr class="badge rounded venue-badge venue-short-form">Workshop / Poster</abbr></div></li>
    <li><div class="abbr"><abbr class="badge rounded venue-badge venue-other">Other</abbr></div></li>
  </ol>
</div>

<div class="publications">
{% bibliography --query @inproceedings %}
</div>

<div class="publication-search-bottom">
  {% include bib_search.liquid %}
</div>
