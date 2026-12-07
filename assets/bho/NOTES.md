# BHO case study: notes

## Waiting on the owner (shown on the page as dashed "To do" chips)
- **Lo-fi to hi-fi:** "What I changed and why", one note for each of the five pages.
- **Reflection:** what AI sped up, what had to be corrected, and how to use it next time.
- **Outcome:** left out at the owner's request. A commented stub is in `content.js`.

## Checked against the files, worth a look
- **The lo-fi wireframes contain text labels** (field names and [placeholder] values). The brief described them as "text-free grey rectangles", so the page doesn't say they are text-free.
- **Pipeline status lo-fi** shows three sources (WeatherLink, APRSWxNet and Weather Underground) with a fallback chain and an error/retry log. It has no uptime view. The Dashboard lo-fi also shows three sources. The gallery caption says what is in the image, and that the page was later cut to WeatherLink only. The brief's caption ("WeatherLink uptime, key stats, recent incidents") describes the hi-fi page.
- **"I understand" checkbox:** the decisions list says replacing the dataset needs one, as the brief states. The hi-fi Replace Historical Dataset dialog shows the current vs. new comparison but no checkbox.
- **Role:** the page says Design Lead, as the owner described it. The product spec lists a different person as the Code4Community design lead.
- **Hi-fi frame for Historical import:** the pair uses the parsed view with flags (row 2, column 1 of the board). Other frames are available.
