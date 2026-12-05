---
layout: page
title: English Football Points Adjustments
description: Explore points deducted, added or restored in English league football, with the recorded reason for each decision.
importance: 2.5
img: assets/img/English_Football_Points_Adjustment.png
---

<link rel="stylesheet" href="{{ '/assets/css/team-rankings.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/football-tools.css' | relative_url }}">
<link rel="stylesheet" href="{{ '/assets/css/points-adjustments.css' | relative_url }}">

<div class="team-rankings football-tool points-adjustments" id="points-adjustments">
  <form id="adjustment-filters" class="football-panel" aria-label="Filter points adjustments">
    <fieldset class="adjustment-filters" disabled>
      <div class="football-field adjustment-search">
        <label for="adjustment-search">Search</label>
        <input id="adjustment-search" type="search" placeholder="e.g. Everton or appeal" autocomplete="off">
      </div>
      <div class="football-field">
        <label for="adjustment-club">Club</label>
        <select id="adjustment-club"><option value="">All clubs</option></select>
      </div>
      <div class="football-field">
        <label for="adjustment-season">Season</label>
        <select id="adjustment-season"><option value="">All seasons</option></select>
      </div>
      <div class="football-field">
        <label for="adjustment-type">Adjustment</label>
        <select id="adjustment-type">
          <option value="">All adjustments</option>
          <option value="deduction">Deductions</option>
          <option value="addition">Points added</option>
          <option value="unchanged">No points change</option>
        </select>
      </div>
      <button class="rankings-button" type="reset">Clear filters</button>
    </fieldset>
  </form>

  <p id="adjustment-status" class="rankings-note" role="status"></p>
  <button id="adjustment-retry" type="button" class="rankings-button" hidden>Try again</button>
  <div id="adjustment-results" hidden>
    <p class="rankings-note adjustment-scroll-hint">Scroll across the table to read the notes.</p>
    <div class="football-table-scroll adjustment-table-scroll" tabindex="0" role="region" aria-label="Points adjustment records">
      <table class="adjustment-table" aria-label="English football points adjustments">
        <thead>
          <tr>
            <th scope="col"><button type="button" data-sort="club">Club <span aria-hidden="true">↕</span></button></th>
            <th scope="col" aria-sort="descending"><button type="button" data-sort="date">Date / season <span aria-hidden="true">↓</span></button></th>
            <th scope="col"><button type="button" data-sort="points">Points <span aria-hidden="true">↕</span></button></th>
            <th scope="col">Notes</th>
          </tr>
        </thead>
        <tbody></tbody>
      </table>
    </div>
  </div>
  <p class="rankings-note"><a href="https://github.com/seanelvidge/England-football-results/blob/main/Club_Points_Adjustments.csv">View the source CSV on GitHub</a>.</p>
  <noscript><p>Enable JavaScript to search and filter the points adjustments.</p></noscript>
</div>

<script defer src="https://cdnjs.cloudflare.com/ajax/libs/PapaParse/5.4.1/papaparse.min.js"></script>
<script defer src="{{ '/assets/js/team-rankings-data.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/football-tools.js' | relative_url }}"></script>
<script defer src="{{ '/assets/js/points-adjustments.js' | relative_url }}"></script>
