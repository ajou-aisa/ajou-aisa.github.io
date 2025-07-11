---
layout: page
permalink: /publications/
title: publications
description: the entire collection of papers from AISA
nav: true
nav_order: 2
---

<!-- Bibsearch Feature -->

{% include bib_search.liquid %}

<div class="publications">
{% bibliography --query @inproceedings %}
</div>
