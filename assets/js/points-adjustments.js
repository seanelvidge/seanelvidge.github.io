(function () {
  "use strict";

  const { csv, date, element } = FootballTools;
  const form = document.getElementById("adjustment-filters");
  const controls = form.querySelector("fieldset");
  const search = document.getElementById("adjustment-search");
  const club = document.getElementById("adjustment-club");
  const season = document.getElementById("adjustment-season");
  const type = document.getElementById("adjustment-type");
  const status = document.getElementById("adjustment-status");
  const retry = document.getElementById("adjustment-retry");
  const results = document.getElementById("adjustment-results");
  const body = results.querySelector("tbody");
  const sortButtons = results.querySelectorAll("[data-sort]");
  const collator = new Intl.Collator("en-GB");
  const signedPoints = new Intl.NumberFormat("en-GB", { signDisplay: "exceptZero" });
  const typeLabels = { deduction: "Deduction", addition: "Addition or restoration", unchanged: "No points change" };
  const compare = {
    club: (a, b) => collator.compare(a.club, b.club),
    date: (a, b) => a.timestamp - b.timestamp,
    points: (a, b) => a.points - b.points,
  };
  let records = [];
  let sort = "date";
  let direction = -1;

  function toRecord(row) {
    const timestamp = FootballRankingsData.parseDate(row.Date);
    const deducted = String(row.Pts_deducted).trim();
    if (!Number.isFinite(timestamp) || !/^[+-]?\d+$/.test(deducted)) {
      throw new Error("A points adjustment has an invalid date or points value.");
    }

    // The CSV stores deductions as positive values. Show the change to the club's points total.
    const points = -Number(deducted);
    const type = points < 0 ? "deduction" : points > 0 ? "addition" : "unchanged";
    const dateLabel = date(timestamp);
    const searchText = [row.Team, row.Season, row.Date, dateLabel, signedPoints.format(points), typeLabels[type], row.Notes].join(" ").toLowerCase();
    return { club: row.Team, season: row.Season, date: row.Date, timestamp, dateLabel, points, type, notes: row.Notes, searchText };
  }

  function addOptions(select, values) {
    for (const value of values) {
      const option = element("option", null, value);
      option.value = value;
      select.append(option);
    }
  }

  function tableRow(record) {
    const row = element("tr");
    const name = element("th", null, record.club);
    name.scope = "row";
    const time = element("time", null, record.dateLabel);
    time.dateTime = record.date;
    const when = element("td");
    when.append(time, element("span", "adjustment-season", record.season));
    const badge = element("span", "adjustment-points", signedPoints.format(record.points));
    badge.setAttribute("data-type", record.type);
    const points = element("td");
    points.append(badge);
    row.append(name, when, points, element("td", null, record.notes || "—"));
    return row;
  }

  function render() {
    const terms = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const matches = records.filter(
      (record) =>
        (!club.value || record.club === club.value) &&
        (!season.value || record.season === season.value) &&
        (!type.value || record.type === type.value) &&
        terms.every((term) => record.searchText.includes(term))
    );
    matches.sort((a, b) => direction * compare[sort](a, b) || compare.date(b, a));
    body.replaceChildren(...matches.map(tableRow));
    results.hidden = matches.length === 0;
    status.textContent = matches.length
      ? `Showing ${matches.length} of ${records.length} ${records.length === 1 ? "record" : "records"}.`
      : records.length
        ? "No records match your filters."
        : "The CSV contains no points adjustments.";
  }

  async function load() {
    const retrying = document.activeElement === retry;
    retry.disabled = true;
    status.textContent = "Loading points adjustments…";
    try {
      const rows = await csv("Club_Points_Adjustments.csv", ["Season", "Date", "Team", "Pts_deducted", "Notes"]);
      records = rows.map(toRecord);
      addOptions(club, [...new Set(records.map((record) => record.club))].sort(collator.compare));
      addOptions(season, [...new Set(records.map((record) => record.season))].sort().reverse());
      controls.disabled = false;
      render();
      retry.hidden = true;
      if (retrying) search.focus();
    } catch (error) {
      status.textContent = "Could not load the points adjustments. Try again or open the source CSV below.";
      retry.hidden = false;
      console.error(error);
    } finally {
      retry.disabled = false;
      if (retrying && !retry.hidden) retry.focus();
    }
  }

  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("reset", (event) => {
    event.preventDefault();
    for (const field of [search, club, season, type]) field.value = "";
    render();
  });
  search.addEventListener("input", render);
  for (const filter of [club, season, type]) filter.addEventListener("change", render);
  retry.addEventListener("click", load);
  for (const button of sortButtons) {
    button.addEventListener("click", () => {
      const key = button.dataset.sort;
      direction = key === sort ? -direction : key === "date" ? -1 : 1;
      sort = key;
      for (const heading of sortButtons) {
        heading.closest("th").removeAttribute("aria-sort");
        heading.querySelector("span").textContent = "↕";
      }
      button.closest("th").setAttribute("aria-sort", direction === 1 ? "ascending" : "descending");
      button.querySelector("span").textContent = direction === 1 ? "↑" : "↓";
      render();
    });
  }
  load();
})();
