---
layout: post
title: All England football league results (v2)
date: 2026-12-01 10:40:00
description: Version 2 of the database of all English football league results from 1888 onwards as a plain text file.
tags: football
thumbnail: assets/img/england_league_results.png
image_decorative: true
related_posts: true
giscus_comments: true
---

<style>
.job-table {
    width: 100%;
}

.job-table th,
.job-table td {
    padding: 10px 15px;
    vertical-align: top;
}

.job-table th:first-child,
.job-table td:first-child {
    width: 25%;
    padding-right: 20px;
    white-space: nowrap;
}
</style>

I originally put together a plain text (CSV) of English league results going back to 1888 so I could ask questions like "[how much has home advantage changed?]({% post_url 2025-01-13-Home_advantage_in_English_football %})" without first spending a weekend assembling the data. However, once the file was available, people also started using it the other way round. Someone who knew their club's history could look up a particular Saturday and spot something I had missed. Those corrections have been a valuable part of maintaining the database.

For version 2 I wanted to take that club-by-club approach across the whole file. Could AI agents help find the awkward cases, track down the evidence, and, most importantly, leave enough of a trail of evidence for somebody else (me!) to check their work? There's an obvious trap here. Much of the early data in my original file came from other collated databases, including the fantastic work of [James Curley](http://dx.doi.org/10.5281/zenodo.13158), the [Rec.Sport.Soccer Statistics Foundation](https://www.rsssf.org/) and the [English National Football Archive](https://www.enfa.co.uk/). If an agent finds the same score on a website that also used these all we have learned is how accurately the score was copied, not verified additional accounts of the match.

## Giving the AI agents a job each

Every row in the database got a permanent _audit ID_, which acts as the matches 'fingerprint'. The ID stays the same if/when the date changes this helps us evidence the match results against additional data as we find it. The model underpinning the AI agents was OpenAI's gpt-6.2-astra, the main part I had to build was a way to divide up the research, keep the sources and decide when the evidence justified an edit. An _agent_ here means a separate working session with a particular brief, access to research tools and somewhere to save its findings. There were four jobs:

| Job               | What it did                                                                                                                                                                                                                       |
| ----------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Coordinator       | Divided up the seasons and clubs, assigned work, and brought the findings together. If both clubs queried the same fixture, the coordinator kept both sets of evidence under one match ID.                                        |
| Club historian    | Investigated one club at a time. It compared the season's fixture list in both directions (including games that might be missing from my file), followed name changes and looked for League decisions affecting points.           |
| Database auditor  | Used Python to check things we could calculate exactly, such as whether the goals agreed with the result, whether a fixture appeared twice, and whether a season's matches and points adjustments reproduced the published table. |
| Evidence verifier | Took a proposed correction back to its sources, looked for a contrary account and recorded which fields the evidence actually supported. Verifiers also sampled entries the historians had left alone.                            |

{: .job-table}

Each club had its own research notebook and source register. Where practical, the home and away historians did their first pass without seeing each other's conclusions. (Purely from an implementation point of view the work was queued in SQLite, so another session could resume an interrupted season with the newspaper references, unresolved questions and completed checks already to hand.)

Many decisions I wanted to make myself. One was what we meant by a club. Accrington F.C. and Accrington Stanley need separate histories, however similar the names look in a results search. Another was what to do with uncertain dates. A newspaper using a new club name in August establishes that it was in use by August. Giving it an exact adoption date requires a different piece of evidence. I asked for those uncertainties to be kept and for proposed edits to be written to a separate copy. The original already contained corrections I had made and others that readers had flagged, including (a lot of fantastic) contributions from Jon Sinclair ([wfc.net](https://wfc.net/)).

## What counts as verified?

I tested the machinery on a small set of invented records first. I planted six mistakes, including a wrong score that was perfectly consistent with the goals columns and a match missing altogether. The checks found all six using the reference data. I then ran a nine-package historical pilot. Preston North End and Aston Villa in 1888/89 tested what we could establish for the first League season. Everton's 2023/24 points deductions tested how to record an original decision and its appeal. Bury in 2019/20 tested a particularly useful case for a database audit: "What should a historian investigate when the file contains no fixtures for the club at all?".

For the full run we graded the evidence for each field. A season's results grid can be excellent evidence for the score and tell you absolutely nothing about the date.

| Level | What we could say about that field                                           |
| ----- | ---------------------------------------------------------------------------- |
| 0     | We had yet to examine it.                                                    |
| 1     | We had run internal consistency checks.                                      |
| 2     | We had compared it with an external source whose independence was uncertain. |
| 3     | Adequate independent historical evidence supported the value.                |
| 4     | Multiple genuinely independent historical sources corroborated it.           |

The distinction between levels 2 and 4 came up repeatedly. Two club historians could find the same match report. Two newspapers could even print the same agency dispatch. I got the models to record the publication, date, page or link, what it said, and any indication of where the information came from. Those details matter much more than the number of search results.

One example I like comes from Middlesbrough against West Bromwich Albion on 21 January 2025. My file had Middlesbrough winning 2–0. Read the home row and away column of the [EFL's own end-of-season results grid](https://images.gc.eflservices.co.uk/ca1a0b61-e270-4ccb-9eab-752f74b4ee7c.pdf#page=123) and you get 0–2. Before suggesting a change to the database, a verifier agent checked the printed cell in the PDF. Then it went back to the match reports. [West Brom's account](https://www.wba.co.uk/news/middlesbrough-2-0-albion) describes Hayden Hackney opening the scoring for Middlesbrough and Ben Doak scoring their second. The [BBC's report](https://www.bbc.co.uk/sport/football/live/cpqll91nvp3t) also has a 2–0 home win. (Obviously) I kept the 2-0 score as it was.

That particular comparison covered 4,968 fixtures in nine grids across three seasons on the EFL's website. Ten printed scores disagreed with the database, all in 2024/25. Match reports supported the existing score in every case. There was also a useful arithmetic check. The results in the database reproduced the official win, draw, loss and goals totals for all 72 EFL clubs that season. Substituting the ten printed scores made the totals wrong for 14 clubs. Simple arithmetic told us there was a problem with the suggested substitutions.

## Matches that happened and then disappeared from the table

Version 2 of the database explicitly includes expunged results. Take Aldershot in 1991/92. They played 36 League games before resigning in March. If you were at one of those games, you might reasonably expect to find it in a database of matches played. If you include it when reconstructing the official final table, you will get the wrong answer.

There is now an integer column called `Expunged` in the database. A value of `1` means the result was removed from the official standings. To build a league table, select rows with `Expunged = 0`, then apply the scoring rules and points adjustments for that season. For my [team-strength ratings]({% post_url 2026-10-24-Football_rankings_and_winning_margins %}) I use all the matches played, including the expunged ones. The players' performance on the day still tells the model something. Making that choice explicit also gave the historians a better question to research. A report of the final whistle can establish the score. A subsequent League ruling can establish what became of it.

## How much compute did this all take?

The framework, pilot and full historical audit ran for 14 hours and 47 minutes. I allowed up to eight specialist agents to work concurrently under the coordinator. In total the run recorded **61.4 million tokens** of model usage. This figure covers the whole audit run and the time includes searches, Python checks and replaying the saved work.

Over that time the agents completed 20,575 research packages across 149 historical clubs. At the end of it, we had checked every English football league match in history. The findings uncovered 256 changes that were required of the database: 2 score corrections, 1 missed fixture, 72 date corrections and 181 edits to the points deduction/addition page, and history of club names. The agents presented me with all of the evidence for the changes and each was checked by me before being committed to the database.

That was the v2 release of the database as of 1 December 2026 (you can still access version 1 of the database on github by checking out the v1 tag). The club notebooks/databases that I have built will stay open for further evidence in the future.

To access the data (which as well as all the league results also covers team-strength ratings, division names, points deductions and additions, club logos and colours, periods of league participation and historic name changes of clubs) please visit [https://github.com/seanelvidge/England-football-results](https://github.com/seanelvidge/England-football-results).
