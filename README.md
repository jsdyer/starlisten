# Star Listen

[Open Star Listen](https://coolcode.ca/starlisten/) · [Browse the data](web/data/)

Search Breakthrough Listen observations by target and telescope, explore radio events and compare light-travel times.

<!-- coolcode:guide -->
Select ProxCen for 24 Parkes entries. At 1.3 parsecs, an immediate reply takes about 8.5 years for the round trip. Try GJ699 to compare event groups with pointings. The paper reports zero candidates after interference screening.
Pick HIP105932 to see 64 groups. Choose a frequency bar to open the original group numbers. Use the map or keyboard-accessible list to switch positions.\n<!-- /coolcode:guide -->

## Reading the chart\n\nThe map picks the nearest filtered point in projected display coordinates. Frequency bars count event groups, once per CSV row, by FreqMid in MHz. Each bin starts at its lower edge and omits its upper edge, except for the final inclusive bin. Record links include the receiver and any chosen transmission year. The frequency selection is temporary.\n\n## Data and methods

Breakthrough Listen 2019 observation tables and event group files. Target labels can include calibrators and objects other than stars. This is a fixed edition. Source pages can change independently.

[Price et al.](https://arxiv.org/abs/1906.07750) describe a 1,327-star sample. Here the 1,320 distinct strings are literal labels in 3,033 table rows, not the paper’s population statistic. An observation is [receiver number, MJD, RA, declination, distance in parsecs or null, PDF page]. A group is [source CSV index, FreqMid in MHz, Nevent]. CSV groups join by receiver number and target label after removing a trailing Parkes _S. No group is assigned to a particular observation date. The travel estimate assumes an instantaneous response, fixed distance and 3.26156 light years per parsec. Sky positions use the first occurrence per label.

To reproduce the fixed edition, download [listen2019_tables.pdf](https://seti.berkeley.edu/listen2019/listen2019_tables.pdf) and the three [event CSVs](https://seti.berkeley.edu/listen2019/opendata.html) with their original filenames into a folder. Install Poppler and run `python3 scripts/import_edition.py /path/to/folder`. The importer checks source hashes, matching and totals before replacing targets.json. Add verified alternate names to aliases.json keyed by exact target.

## Using a shared link

Copy link to selection preserves the public record without search text. The standard CoolCode header provides site search, aggregate visit counts by tool ID and the report form. No search text or account information is required. This edition has no scheduled downloads. Updates follow editorial review.

## Expand or customize

Edit the data under `web/data/` and check each source against its original record. Retain the prior edition in Git. For a new edition, revise `config/edition.json`, the visible dates and examples, the scope in `tool.json` and the evidence checks. Update counts only after reconciling changes. Searches run locally in the tab. No account or API key is required. Opening source links contacts the named provider.

Run the following from the repository root with Python 3.12+ and Node 24+. Building uses only local files.

```sh
node --test tests/*.test.mjs
python3 -m unittest discover -s tests -v
python3 scripts/build.py
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000/ for a local preview. For the browser tests install `python3 -m pip install -r tests/browser-requirements.txt`, then `python3 -m playwright install chromium` and run `python3 tests/browser_smoke.py`. Set CHROMIUM_PATH to use an existing Chromium binary. Pull requests run checks. After review, a push to main runs the tests and publishes the static build through GitHub Pages. Forks need their own Pages configuration and site metadata.
