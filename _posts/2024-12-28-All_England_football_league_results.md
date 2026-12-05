---
layout: post
title: All England football league results
date: 2024-12-28 10:09:00
description: Download English football league results from 1888 onwards as CSV, with historical scores, divisions and optional team-strength ratings, or explore the interactive tools.
tags: football
thumbnail: assets/img/england_league_results.png
image_decorative: true
related_posts: true
giscus_comments: true
---

This article describes a plain text database of all England football (soccer) league results from 1888 to the present day (covering over 213,000 matches).

You can access the latest database on its dedicated github page: [England-football-results](https://github.com/seanelvidge/England-football-results/tree/main)

## Download the English football results CSV

- [Download the match-results CSV](https://raw.githubusercontent.com/seanelvidge/England-football-results/main/League_Results.csv) for dates, seasons, clubs, scores and divisions.
- [Download results with team-strength ratings](https://raw.githubusercontent.com/seanelvidge/England-football-results/main/League_Results_Rankings.csv) for the additional model estimates used by the [historical rankings chart]({{ '/teamRankings' | relative_url }}) and [match probability calculator]({{ '/matchProbs' | relative_url }}).

The database covers English league football from 1888 onwards, as divisions were introduced and reorganised. It is not a record of every competition: FA Cup, League Cup, European fixtures and friendlies are outside its scope. A club's absence in a period can reflect time outside the covered leagues, rather than a missing season of football. The newest recorded match date, rather than today's date, determines the available coverage.

## Coverage and columns

The database is updated nightly for the top four tiers in England: Premier League, EFL Championship, EFL League One and EFL League Two. The motivation for making the database is that I do a lot of statistical analysis on various bits and pieces in football (you can see some [here](https://seanelvidge.com/articles/tag/football/)), and not having an easy to read database really slows me down.

The [database](https://github.com/seanelvidge/England-football-results/tree/main) is a comma (",") delimited csv file with the following columns:

| Column   | Details                                                                                                                                         |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------- |
| Date     | the day of the match (string; format "YYYY-MM-DD")                                                                                              |
| Season   | the season the match took place in (string; format "YYYY/YYYY")                                                                                 |
| HomeTeam | the home team name (string)                                                                                                                     |
| AwayTeam | the away team name (string)                                                                                                                     |
| Score    | the final score (string; format "X-Z")                                                                                                          |
| hGoal    | number of goals scored by the home team (integer; "X" from the "Score" column)                                                                  |
| aGoal    | number of goals scored by the away team (integer; "Z" from the "Score" column)                                                                  |
| Division | name of the division the match was played in (string)                                                                                           |
| Tier     | numerical representation of the tier which the match was from: 1, 2, 3 or 4, where "1" is the top tier (currently the Premier League) (integer) |
| Result   | the result "H" (home win), "A" (away win), "D" (draw) (string)                                                                                  |
| Expunged | 1 if the result was removed from the league standings, otherwise 0 (integer)                                                                    |

Use only rows with `Expunged = 0` to reconstruct your own league tables (you can use [my league table generator here](https://seanelvidge.com/leaguetable)).

Whilst numerous databases of English football league results are available online, both as interactive websites and downloadable datasets, this database aims to be the most comprehensive, accurate and thoroughly verified record available. An extensive historical audit, combining human expertise with AI-assisted research, has identified and corrected hundreds of errors that have persisted across existing historical databases, including incorrect scorelines and fixture dates. You can read more details about [this process here]({% post_url 2026-12-01-All_England_football_league_results_version_2 %}).

Club names can be a source of confusion when dealing with such an extensive historical record. A detailed history of club name changes is also [available on my github page](https://github.com/seanelvidge/England-football-results#english-team-names). For consistency, the most recent name of each club is used throughout the database, rather than the name under which it competed at the time of each fixture. Whilst this means that some fixtures are presented differently from contemporary records, it greatly simplifies statistical analysis across the full history of English league football.

To complement the [club name history dataset](https://github.com/seanelvidge/England-football-results#english-team-names), the answer to the most common set of questions I have received in terms of team names:

- [Accrington F.C.](https://en.wikipedia.org/wiki/Accrington_F.C.) is a different team to [Accrington Stanley](https://en.wikipedia.org/wiki/Accrington_Stanley_F.C.). Acrrington F.C. were one of the founder members of the Football League, but unfortunately were dissolved in 1896.
- [Brighton & Hove Albion](https://en.wikipedia.org/wiki/Brighton_%26_Hove_Albion_F.C.), [New Brighton Tower](https://en.wikipedia.org/wiki/New_Brighton_Tower_F.C.) and [New Brighton](https://en.wikipedia.org/wiki/New_Brighton_A.F.C.) are all different clubs. New Brighton Tower were in existence from 1896-1901 and whilst Brighton & Hove Albion were formed in 1901, the "spiritual" successor to New Brighton Tower, was New Brighton (1921-1983 and 1993-2012; originally formed by the relocation of [South Liverpool](<https://en.wikipedia.org/wiki/South_Liverpool_F.C._(1890s)>))
- Burton [Swifts](https://en.wikipedia.org/wiki/Burton_Swifts_F.C.), [Wanderers](https://en.wikipedia.org/wiki/Burton_Wanderers_F.C.), [United](https://en.wikipedia.org/wiki/Burton_United_F.C.), [Town](https://en.wikipedia.org/wiki/Burton_Town_F.C.) and [Albion](https://en.wikipedia.org/wiki/Burton_Albion_F.C.) are all different teams. Burton Swifts joined with Wanderers to form Burton United in 1901, which in 1924 merged with Burton Town and in 1950 merged with the newly formed Burton Albion.
- Whilst [Leeds Unitd](https://en.wikipedia.org/wiki/Leeds_United_F.C.) were formed following/replacing [Leeds City](https://en.wikipedia.org/wiki/Leeds_City_F.C.) (and played in the same ground). No players or management from Leeds City moved to Leeds United so we treat them as separate football clubs.
- [Middlesbrough Ironopolis](https://en.wikipedia.org/wiki/Middlesbrough_Ironopolis_F.C.) (1889-1894) is separate team from [Middlesbrough](https://en.wikipedia.org/wiki/Middlesbrough_F.C.) (1876-).
- [Rotherham County](https://en.wikipedia.org/wiki/Rotherham_County_F.C.) merged with [Rotherham Town](<https://en.wikipedia.org/wiki/Rotherham_Town_F.C._(1899)>) in 1925 to form [Rotherham United](https://en.wikipedia.org/wiki/Rotherham_United_F.C.).
- [Wigan Athletic](https://en.wikipedia.org/wiki/Wigan_Athletic_F.C.) were formed (1932) a year after [Wigan Borough](https://en.wikipedia.org/wiki/Wigan_Borough_F.C.) were wound up (1931) and we treat them separately. Wigan Athletic was the sixth attempt to create a stable football club in Wigan following the dissolving of Wigan A.F.C., [County](https://en.wikipedia.org/wiki/Wigan_County_F.C.) (1897-1900), [United](https://en.wikipedia.org/wiki/Wigan_United_A.F.C.) (1896-1914), [Town](https://en.wikipedia.org/wiki/Wigan_Town_A.F.C.) (1905-1908) and [Borough](https://en.wikipedia.org/wiki/Wigan_Borough_F.C.) (1920-1931).

Hopefully there are lots of fun things you can do with this, please let me know about any of them! A couple of simple examples:

- You can use the form on this site to work out a league table for any given season and division or for any arbitrary date range, from 1888 to present (remembering before 1981 there was only [2 points for a win](https://en.wikipedia.org/wiki/Three_points_for_a_win) in English football): [https://seanelvidge.com/leaguetable](https://seanelvidge.com/leaguetable)
- To find the Head-to-Head statistics of any two clubs who have played in the English Football League visit: [https://seanelvidge.com/h2h](https://seanelvidge.com/h2h)
  - This url can have the team names passed directly into the url, e.g. to get the head-to-head statistics of Arsenal v Chelsea visit: [Arsenal vs Chelsea league head-to-head]({{ '/h2h' | relative_url }}?team1=Arsenal&team2=Chelsea).

## Analyses using these results

The same results underpin my work on [home advantage in English football]({% post_url 2025-01-13-Home_advantage_in_English_football %}), [points needed to avoid relegation]({% post_url 2025-11-08-40_points_to_avoid_relegation %}) and [Bayesian football team-strength ratings]({% post_url 2025-12-15-Football_team_rankings %}). For a worked comparison, see the [Manchester United vs Liverpool league record]({{ '/football/manchester-united-vs-liverpool/' | relative_url }}), or browse the [football statistics and data hub]({{ '/football/' | relative_url }}).
