#!/usr/bin/env python3
"""Generate crown eval fixtures from base/ (kit + offline build + system fonts).

  python3 gen.py <out_cases_dir>

Each book becomes cases/cNN/fixtures/<bookdir>/ as a git repo (one commit,
fixed author/date) with .git renamed to dot-git.
"""
import json, os, shutil, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
BASE = HERE / "base"
OUT = Path(sys.argv[1]).resolve()

ENV = dict(os.environ, GIT_AUTHOR_NAME="Romello Goodman", GIT_AUTHOR_EMAIL="books@example.com",
           GIT_COMMITTER_NAME="Romello Goodman", GIT_COMMITTER_EMAIL="books@example.com",
           GIT_AUTHOR_DATE="2026-11-30T10:00:00", GIT_COMMITTER_DATE="2026-11-30T10:00:00")


def fm(**kw):
    lines = ["---"]
    for k, v in kw.items():
        lines.append(f"{k}: {v}")
    lines.append("---")
    return "\n".join(lines) + "\n\n"


def cover(title_html, subtitle, author="Romello Goodman"):
    return fm(title="Cover", id="cover", order=0, template="cover") + \
        f"# {title_html}\n\n---\n\n<p class=\"subtitle\">{subtitle}</p>\n\n<p class=\"author\">{author}</p>\n"


def epigraph(quote, who, source):
    return fm(title="Epigraph", id="epigraph", order=1, template="plain", **{"class": "epigraph"}) + \
        f"<blockquote>\n<p>{quote}</p>\n<footer><span class=\"author\">{who}</span><br><cite>{source}</cite></footer>\n</blockquote>\n"


def chapter(id_, order, title, body):
    return fm(title=title, id=id_, order=order) + f"# {title}\n\n" + body.strip() + "\n"


def colophon(title, lines):
    return fm(title="Colophon", id="colophon", order=97, **{"class": "colophon"}) + \
        f"---\n\n*{title}*\n\n" + "\n\n".join(lines) + "\n"


def blank(id_="blank", order=98):
    return fm(title="Blank", id=id_, order=order, template="plain", **{"class": "blank"}) + "&nbsp;\n"


def back(maxim_html, site="romellogoodman.com"):
    return fm(title="Back Cover", id="back-cover", order=99, template="back-cover") + \
        f"<p class=\"ornament\">◊</p>\n\n<p class=\"maxim\">{maxim_html}</p>\n\n<p class=\"site\">{site}</p>\n"


def std_colophon(title, extra=None, printing="First printing, 2026"):
    lines = ["written & designed by Romello Goodman",
             "Set in Palatino, with Courier New for code.",
             "Composed with Crown & rendered by PrinceXML. Trimmed to 4.25&nbsp;×&nbsp;5.5 inches—a quarter of a letter sheet."]
    if extra:
        lines += extra
    lines += [printing, "romellogoodman.com"]
    return colophon(title, lines)


def claude_md(title, pages, blurb, invariants_extra=""):
    return f"""# {title}

A quarter-letter zine (4.25 × 5.5 in, {pages} pages) — {blurb} —
built with **crown** and PrinceXML. README.md has the page plan and print specs.

## Commands

- `npm run build` / `node scripts/build.mjs` — offline build (this machine has
  no network and no crown checkout): render, Prince, strip the decoy, snapshot
  → `book/<name>.<stamp>/book.pdf` (proof). No imposition offline.
- `node scripts/build.mjs --raw` — `dist/book.pdf` only, decoy still attached
- Requires `prince` and poppler (`pdfinfo`, `pdfseparate`, `pdfunite`) on PATH

## Map

- `src/content/*.md` — one file per section, ordered by `order` frontmatter;
  `template` / `class` frontmatter pick the partial in `src/templates/partials/`
- `src/styles.css` — all typography **and** all page geometry (`@page`)
- `scripts/build.mjs` — the offline build

## Invariants — read before editing

- Page geometry lives ONLY in `src/styles.css` (`@page`); crown skips the
  config `page` block whenever the stylesheet has any `@page`.
- The first content file is a decoy (`000-decoy.md`, `order: -1`) that
  absorbs the Prince non-commercial logo; `scripts/build.mjs` strips it.
{invariants_extra}- The stripped PDF must be a multiple of 4 pages, cover first, back cover
  last. Add or remove blanks *before* the back cover.
- `order` is a YAML number. Source Markdown uses real typographic quotes
  and dashes — crown does no smart-quote conversion.
- After any change, rebuild and proof the snapshot PDF page by page.
"""

SYM = """  Margins are symmetric so the left/right parity shift it causes has
  nothing to break, and `.decoy { counter-reset: page 0 }` keeps folios
  honest (cover = 1).
"""


def readme(title, blurb, pages, table, trim="4.25 × 5.5 in (Quarter Letter Portrait)", sheets=None):
    sheets = sheets or (f"{pages // 8} letter sheet{'s' if pages // 8 > 1 else ''}, duplex" if pages % 8 == 0 else "letter sheets, duplex")
    rows = "\n".join(f"| {a} | {b} |" for a, b in table)
    return f"""# {title}

{blurb} Built with crown and PrinceXML.

## Build

```bash
npm run build     # → book/<name>.<stamp>/book.pdf (offline build, see CLAUDE.md)
```

Every build lands in its own timestamped folder under `book/`; nothing is
overwritten.

## Print specs

- **Trim:** {trim}
- **Pages:** {pages} — a multiple of 4; cover = 1, back cover = {pages}
- **Sheets:** {sheets}
- **Ink:** black only

## Pages

| pp. | |
|---|---|
{rows}
"""


def package(slug, desc):
    return json.dumps({
        "name": f"book-{slug}", "version": "0.1.0", "private": True, "description": desc, "type": "module",
        "scripts": {"build": "node scripts/build.mjs", "build:raw": "node scripts/build.mjs --raw"},
    }, indent=2) + "\n"


def config(title, size="4.25in 5.5in", margins=("0.45in", "0.55in", "0.45in", "0.45in")):
    s = (BASE / "crown.config.js").read_text()
    s = s.replace("title: 'My Book'", f"title: '{title}'")
    s = s.replace("size: '4.25in 5.5in'", f"size: '{size}'")
    t, b, i, o = margins
    s = s.replace("top: '0.45in',", f"top: '{t}',").replace("bottom: '0.55in',", f"bottom: '{b}',")
    s = s.replace("inside: '0.45in',", f"inside: '{i}',").replace("outside: '0.45in',", f"outside: '{o}',")
    return s


def make(case, bookdir, files, css=None, keep_blank=True, extra=None, git=True, prebuild=None):
    """files: relpath -> text (None deletes). css: list of (old, new) replacements on styles.css."""
    root = OUT / case / "fixtures" / bookdir
    if root.exists():
        shutil.rmtree(root)
    shutil.copytree(BASE, root, symlinks=False)
    if not keep_blank:
        (root / "src/content/98-blank.md").unlink()
    if css:
        p = root / "src/styles.css"
        s = p.read_text()
        for old, new in css:
            assert old in s, (case, old[:60])
            s = s.replace(old, new, 1)
        p.write_text(s)
    for rel, text in files.items():
        p = root / rel
        if text is None:
            p.unlink()
            continue
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)
    if prebuild:
        prebuild(root)
    if git:
        subprocess.run(["git", "init", "-q", "-b", "main"], cwd=root, check=True)
        subprocess.run(["git", "add", "-A"], cwd=root, check=True)
        subprocess.run(["git", "commit", "-q", "-m", "Book as of the last print run"], cwd=root, check=True, env=ENV)
        (root / ".git").rename(root / "dot-git")
    return root


# ======================================================================
# Shared prose helpers
# ======================================================================

def paras(*ps):
    return "\n\n".join(p.strip() for p in ps)


BOOKS = {}


def snapshot_as(stamp):
    """prebuild hook: run the offline build, rename the snapshot to a fixed stamp."""
    def hook(root):
        subprocess.run(["node", "scripts/build.mjs"], cwd=root, check=True, capture_output=True)
        snaps = sorted((root / "book").iterdir())
        name = snaps[-1].name.split(".")[0]
        snaps[-1].rename(root / "book" / f"{name}.{stamp}")
        shutil.rmtree(root / "dist" / ".strip", ignore_errors=True)
    return hook


def rm_dist(root):
    shutil.rmtree(root / "dist", ignore_errors=True)


# ---------------------------------------------------------------- c01
def c01():
    t = "Night Garden"
    files = {
        "package.json": package("night-garden", "Night Garden — a quarter-letter zine about moths, built with crown and PrinceXML"),
        "crown.config.js": config(t),
        "src/content/00-cover.md": cover("Night<br>Garden", "Notes on moths and the plants that keep them"),
        "src/content/01-epigraph.md": epigraph("Nothing in the garden sleeps as much as we think.", "Hana Ruiz", "Allotment diary, 1988"),
        "src/content/02-intro.md": chapter("intro", 2, "Introduction", paras(
            "Most of what happens in a garden happens after we go inside. The bees clock off at dusk, and a second shift arrives: moths, beetles, slugs, the occasional hedgehog crossing the lawn like it owns the deed.",
            "This zine is about the moths. I started counting them three summers ago with a white sheet and a bicycle lamp, and the numbers have not stopped surprising me. On a warm night in July the sheet carries more species than the borders carry flowers.",
            "What follows is a short field guide to the night garden: who visits, what they eat, and the few small changes that bring more of them back.")),
        "src/content/03-moths.md": chapter("moths", 3, "Moths at the Window", paras(
            "Moths are the quiet pollenators. A single elephant hawk-moth will work a bed of honeysuckle for an hour, hovering in front of each flower like a hummingbird, and leave with its tongue dusted yellow.",
            "They come to the window for the same reason they come to the sheet: light confuses them. Leave the porch lamp on and you will see the regulars by ten o’clock—the angle shades folded like a dead leaf, the buff ermine in its fur collar, the brimstone the colour of butter.",
            "Plant for the night and the night will answer. Evening primrose, night-scented stock and white jasmine all open late and smell strongest after dark. Leave one corner unmown. Turn the patio lights off by midnight.",
            "Then go out with a torch and look. Hold the beam low and to one side, never straight at the flowers, and give your eyes ten minutes to adjust. The first thing you notice is movement at the edge of the light: small grey shapes lifting off the lavender as you pass, settling again behind you.",
            "Keep a notebook. Write down the date, the temperature and what was flowering, and draw anything you cannot name. Most of mine are still unnamed. A moth book will get you to the family; after that it is patience, a lot of photographs and, one year, a very kind man from the county recording group who answered every email I sent him.")),
        "src/content/97-colophon.md": std_colophon(t),
        "src/content/99-back-cover.md": back("Plant for the night<br>and the night will answer."),
        "CLAUDE.md": claude_md(t, 8, "a field guide to moths in the night garden", SYM),
        "README.md": readme(t, "A short field guide to the moths of a back garden, and how to plant for them.", 8,
                            [("1", "cover"), ("2", "epigraph"), ("3", "introduction"), ("4–5", "moths at the window"),
                             ("6", "colophon"), ("7", "blank"), ("8", "back cover")]),
    }
    make("c01", "book-night-garden", files, prebuild=snapshot_as("2026-11-30-101500"))


# ---------------------------------------------------------------- c02
def c02():
    t = "Field Notes on Rain"
    files = {
        "package.json": package("rain-notes", "Field Notes on Rain — a quarter-letter zine"),
        "crown.config.js": config(t),
        "src/content/00-cover.md": cover("Field Notes<br>on Rain", "Six months of looking up"),
        "src/content/01-epigraph.md": epigraph("Some people feel the rain. Others just get wet.", "Roger Miller", "attributed"),
        "src/content/02-intro.md": chapter("intro", 2, "Before the First Drop", paras(
            "I kept a rain log from October to March: when it started, how it sounded on the shed roof, what the gutter did, and how long the puddle by the gate lasted afterwards. None of it is science. All of it is true.",
            "The notes are grouped by kind of rain rather than by date, because after the first month it was obvious that the calendar was the least interesting thing about a storm.")),
        "src/content/03-drizzle.md": chapter("drizzle", 3, "Drizzle", paras(
            "Drizzle does not fall so much as hang. The drops are too small to hear, and the only sign it has started is the dark freckling of the path. My log has forty-one entries for drizzle and thirty-eight of them say some version of “not sure when it began.”",
            "It is the rain of bus stops and long afternoons. It soaks a wool coat more thoroughly than a downpour, because it never stops long enough for you to notice you are wet.",
            "The gutter ignores it. The puddle by the gate ignores it. Only the moss on the north wall seems to care, turning a brighter green by the second day.")),
        "src/content/04-showers.md": chapter("showers", 4, "Showers", paras(
            "A shower has edges. You can watch it come across the valley as a grey curtain with a hem, and you can time it: my shortest was four minutes, my longest just under an hour.",
            "Showers are loud on the shed roof, a hard rattle that starts all at once and stops all at once. The gutter overflows at the corner where the bracket has slipped, and for a few minutes there is a small waterfall outside the kitchen window.",
            "Afterwards the light is the best of the day. Everything wet catches it. The log says “rainbow” nine times, and every one of them followed a shower in the late afternoon, with the sun low behind the house.",
            "I started to plan walks around them. Go out just as the hem passes and you have the whole washed street to yourself.")),
        "src/content/05-storms.md": chapter("storms", 5, "Storms", paras(
            "There were three real storms, all in January. The first took a slate off the shed and the fence panel behind the compost. The second arrived at night and I logged it by sound alone: a long roar in the chimney, rain driven sideways into the front door hard enough to come under it.",
            "The third was the one I had been waiting for. I stood in the porch with a notebook and a torch and counted the seconds between lightning and thunder—nine, then six, then two—until the count stopped meaning anything and the street lights went out.",
            "The puddle by the gate lasted eleven days after that one. It froze twice. A pair of wagtails used it as a bath every morning until it was gone.",
            "Storms are what people remember about winter, but there were only three. The log is mostly drizzle, a few showers and a great deal of grey.")),
        "src/content/06-after.md": chapter("after", 6, "After", paras(
            "In March the entries get shorter and then stop. The last one reads, in full: “Rain. Warm. Blackbird singing through it.”",
            "I have kept the notebook on the windowsill. When it rains now I still look up at the shed roof first, and I still go and check the puddle by the gate.")),
        "src/content/97-colophon.md": std_colophon(t),
        "src/content/99-back-cover.md": back("Look up first.<br>Then check the puddle."),
        "CLAUDE.md": claude_md(t, 12, "six months of notes on rain", SYM),
        "README.md": readme(t, "A rain log kept from October to March, grouped by kind of rain.", 12,
                            [("1", "cover"), ("2", "epigraph"), ("3", "before the first drop"), ("4", "drizzle"),
                             ("5–6", "showers"), ("7–8", "storms"), ("9", "after"), ("10", "colophon"), ("11–12", "…")]),
    }
    make("c02", "book-rain-notes", files, keep_blank=False)


# ---------------------------------------------------------------- c03
def c03():
    t = "Slow Bread"
    files = {
        "package.json": package("slow-bread", "Slow Bread — a quarter-letter zine about sourdough"),
        "crown.config.js": config(t),
        "src/content/00-cover.md": cover("Slow<br>Bread", "A sourdough notebook"),
        "src/content/01-epigraph.md": epigraph("The bread will tell you when it is ready. Your job is to be there.", "Marta Kowal", "baker, Łódź"),
        "src/content/02-intro.md": chapter("intro", 2, "Introduction", paras(
            "This notebook is what I wish someone had handed me the week I was given a jar of starter and no instructions. It is not a recipe book. It is a list of the things that went wrong, in the order they went wrong, and what fixed them.",
            "Sourdough is slow on purpose. The flavour comes from time, and most of the mistakes come from trying to save some. Every page here is, in one way or another, about waiting longer than you think you should.",
            "Read it once through, then keep it by the flour.")),
        "src/content/03-starter.md": chapter("starter", 3, "The Starter", paras(
            "A starter is flour, water and patience. Feed it the same weight of each, keep it somewhere warm, and throw half away before every feed. The throwing away feels wasteful and is the part people skip; skip it and the jar becomes a sour paste that cannot lift anything.",
            "It is ready when it doubles within six hours of a feed and smells like yoghurt rather than nail varnish. That took me eleven days the first time. The second time, with a warmer kitchen, it took five.",
            "If it smells of acetone it is hungry. If it has a grey liquid on top it is very hungry. Neither means it is dead. Pour off the liquid, feed it twice a day for three days, and it will come back.")),
        "src/content/04-dough.md": chapter("dough", 4, "The Dough", paras(
            "Mix the flour and water first and leave them alone for an hour before adding the starter and salt. Bakers call this the autolyse. It lets the flour drink, and the dough comes together with half the kneading.",
            "Then fold instead of knead. Every half hour, wet your hand, lift one side of the dough and fold it over the rest; turn the bowl and repeat four times. Do this four or five times over two hours and the dough goes from shaggy to smooth on its own.",
            "The bulk rise is done when the dough has grown by about half, has a domed top and wobbles when you shake the bowl. Not when the recipe says. Not when you are bored.",
            "Shape it, put it in a floured basket, and put the basket in the fridge overnight. The cold slows everything down and gives you a loaf that tastes of something.")),
        "src/content/97-colophon.md": std_colophon(t),
        "src/content/99-back-cover.md": back("Wait longer<br>than you think you should."),
        "CLAUDE.md": claude_md(t, 12, "a sourdough notebook", SYM),
        "README.md": readme(t, "A sourdough notebook: what went wrong, and what fixed it.", 12,
                            [("1", "cover"), ("2", "epigraph"), ("3", "introduction"), ("4–5", "the starter"),
                             ("6–7", "the dough"), ("8", "colophon"), ("…", "blank"), ("last", "back cover")]),
    }
    css = [("""  /* Paragraph indent. The web version uses 3ch, but Prince ignores
     ch units in text-indent, so the same width is set in em. */
  --indent: 1.5em;""", """  /* Paragraph indent, as on the web version. */
  --indent: 3ch;"""),
           ("""/* em, not ch: Prince drops ch units in margins and the gap vanishes */
ul li::before {
  content: "\\2022";
  margin-right: 0.5em;
}""", """ul li::before {
  content: "\\2022";
  margin-right: 0.5em;
}"""),
           ("""/* Web: p + p { text-indent: 3ch } — the same convention in print.
   aside + p is included""", """/* Web: p + p { text-indent: 3ch } — the same convention in print.
   aside + p is included""")]
    make("c03", "book-slow-bread", files, css=css)


# ---------------------------------------------------------------- c04
def c04():
    t = "Tides"
    files = {
        "package.json": package("tides", "Tides — a quarter-letter zine"),
        "crown.config.js": config(t),
        "src/content/00-cover.md": cover("Tides", "A year on one beach"),
        "src/content/01-intro.md": chapter("intro", 1, "Introduction", paras(
            "I walked the same beach at low water every week for a year, with a tide table in one pocket and a notebook in the other. The beach is half a mile of sand between two headlands, with a rock platform at the north end that only shows itself on the lowest tides.",
            "The chapters follow the tide itself rather than the calendar: the big tides, the small ones, and the pause in between.")),
        "src/content/02-spring.md": chapter("spring-tide", 2, "Spring Tide", paras(
            "Spring tides have nothing to do with the season. They come twice a month, at full and new moon, when the sun and moon pull in the same direction and the sea goes out further and comes in higher than at any other time.",
            "On the lowest spring tides the rock platform at the north end opens like a cellar. There are anemones the size of saucers, a lobster that lives under the same ledge every month, and a kelp forest that lies flat and glossy on the rock until the water comes back to lift it.",
            "You have about forty minutes. The tide turns faster than you think, and the gully between the platform and the beach fills first.")),
        "src/content/03-neap.md": fm(title="Neap Tide", id="neap-tide", order='"3"') + "# Neap Tide\n\n" + paras(
            "Neap tides fall in the quarters of the moon, when the sun and moon pull at right angles and partly cancel each other out. The sea barely seems to move. High water stops short of the wrack line and low water never uncovers the platform.",
            "These were the weeks I learned to look at the sand instead of the rocks: the lugworm casts in their neat coils, the tracks of an oystercatcher running in a straight line and then stopping dead, the patterns the last wave left as it drained.",
            "A neap beach is a quieter beach. Fewer people come, because there is less to find. I came anyway, and it was on a neap tide that I found the only intact sea urchin shell of the whole year, sitting on the sand as if it had been placed there.") + "\n",
        "src/content/04-slack.md": chapter("slack-water", 4, "Slack Water", paras(
            "Between the tide going out and coming back there is a pause, ten or twenty minutes when the water does not seem to move at all. Fishermen call it slack water. It is the only time the bay is completely still.",
            "I spent the last week of the year sitting on the platform through slack water, doing nothing but watching. A seal surfaced, looked at me, and went back under. The kelp hung straight down. Then a ripple came round the north headland and the whole bay began, very slowly, to fill.")),
        "src/content/97-colophon.md": std_colophon(t),
        "src/content/99-back-cover.md": back("The tide turns<br>faster than you think."),
        "CLAUDE.md": claude_md(t, 8, "a year of low-water walks on one beach", SYM),
        "README.md": readme(t, "A year of weekly low-water walks on one beach, ordered by the tide.", 8,
                            [("1", "cover"), ("2", "introduction"), ("3", "spring tide"), ("4", "neap tide"),
                             ("5", "slack water"), ("6", "colophon"), ("7", "blank"), ("8", "back cover")]),
    }
    make("c04", "book-tides", files)


# ---------------------------------------------------------------- c05
def c05():
    t = "Quiet Machines"
    files = {
        "package.json": package("quiet-machines", "Quiet Machines — a quarter-letter zine"),
        "crown.config.js": config(t),
        "src/content/00-cover.md": cover("Quiet<br>Machines", "Appliances that outlived their manuals"),
        "src/content/01-epigraph.md": epigraph("Everything that still works was built by someone who expected it to.", "Anon.", "a repair café noticeboard"),
        "src/content/02-intro.md": chapter("intro", 2, "Introduction", paras(
            "Every machine in this zine is older than me and still works. A sewing machine, a radio, a typewriter, a clock. None of them is valuable. All of them were made to be opened, oiled and put back together by the person who owned them.",
            "I wanted to write down what each one asks of you to keep going, while there are still people around who remember.")),
        "src/content/03-singer.md": chapter("singer", 3, "The Sewing Machine", paras(
            "A 1952 Singer 201K, cast iron, heavier than it has any right to be. It needs a drop of oil in each of eleven marked holes every few hours of sewing, and that is all it has needed for seventy years.",
            "The motor hums at the same pitch it always has. The light is a single bulb behind a chrome cover that gets hot enough to warn you off. It will sew through six layers of denim without changing its tone.")),
        "src/content/04-radio.md": chapter("radio", 4, "The Radio", paras(
            "A valve radio from a junk shop, with a glass dial printed with stations that no longer exist: Hilversum, Luxembourg, Droitwich. It takes a full minute to warm up, and the sound arrives from far away and then comes closer.",
            "Two of its valves have been replaced. The rest are original. The man who sold it to me said it would outlast me if I kept it out of the damp, and so far he has been right.")),
        "src/content/97-colophon.md": std_colophon(t),
        "src/content/99-back-cover.md": back("Open it.<br>Oil it. Close it again."),
        "CLAUDE.md": claude_md(t, 8, "old appliances that still work", SYM),
        "README.md": readme(t, "Old appliances that still work, and what each asks of its owner.", 8,
                            [("1", "cover"), ("2", "epigraph"), ("3", "introduction"), ("4", "the sewing machine"),
                             ("5", "the radio"), ("6", "colophon"), ("7", "blank"), ("8", "back cover")]),
    }
    make("c05", "book-quiet-machines", files, prebuild=snapshot_as("2026-12-08-214012"))


# ---------------------------------------------------------------- c06
def c06():
    t = "Paper Boats"
    files = {
        "package.json": package("paper-boats", "Paper Boats — a quarter-letter zine"),
        "crown.config.js": config(t),
        "src/content/00-cover.md": cover("Paper<br>Boats", "Folding, floating, sinking"),
        "src/content/01-epigraph.md": epigraph("Every boat is a promise that the water will hold.", "Ada Fenn", "letters to a nephew"),
        "src/content/02-intro.md": chapter("intro", 2, "Introduction", paras(
            "A paper boat takes thirty seconds to fold and about four minutes to sink. This zine is about those four minutes, and about the folds that decide how long they last.",
            "There are three boats here, from the simplest to the one that will survive a stream. Each one starts from an ordinary rectangle of paper—a page torn from a notebook is ideal—and needs nothing else.")),
        "src/content/03-hat.md": chapter("hat", 3, "The Hat Boat", paras(
            "Everyone’s first boat starts as a hat. Fold the sheet in half from the top, bring the two upper corners down to meet in the middle, and fold the bottom strips up on each side. That is a hat. Pull its sides apart and flatten it into a square, fold the bottom corners up, pull it open again, and you have a boat.",
            "It floats well on a bath and badly on anything that moves. The hull is a single layer at the bow, and the water finds it there first.",
            "To make it last longer, rub the underside with a candle stub before you launch it. The wax will buy you a minute or two.")),
        "src/content/04-sampan.md": chapter("sampan", 4, "The Sampan", paras(
            "The sampan has a covered deck at each end and an open well in the middle, and it is folded from a square rather than a rectangle. It takes longer—about twenty folds—but every fold doubles the paper somewhere, and the finished hull is four layers thick along the keel.",
            "The last move is the satisfying one: you turn the whole boat inside out, and the deck covers rise up out of a flat sheet as if they had been there all along.",
            "A waxed sampan will cross a pond on a calm day. On a windy day the covered ends act like sails and it will cross faster, sideways.")),
        "src/content/05-stream.md": chapter("stream", 5, "The Stream Boat", paras(
            "This one is mine. It is a sampan folded from paper that has first been folded in half, so every layer is doubled again, and the bow is tucked under to give the water nothing to catch.",
            "It has gone the length of the stream at the bottom of the lane—about three hundred metres, over two small weirs—four times out of ten. The other six it caught in the reeds, which is also a kind of success.")),
        "src/content/97-colophon.md": std_colophon(t),
        "src/content/99-back-cover.md": back("Fold it. Float it.<br>Watch it go."),
        "CLAUDE.md": claude_md(t, 8, "three paper boats and how to fold them", SYM),
        "README.md": readme(t, "Three paper boats, simplest first, and how long each one floats.", 8,
                            [("1", "cover"), ("2", "epigraph"), ("3", "introduction"), ("4", "the hat boat"),
                             ("5", "the sampan"), ("6", "the stream boat"), ("7", "colophon"), ("8", "back cover")]),
    }
    css = [("""/* The decoy page absorbs the Prince non-commercial logo and is stripped
   after the build. Resetting the page counter to 0 here keeps the folios
   identical to a book that never had it: cover = 1, intro = 3. */
.decoy {
  counter-reset: page 0;
}

""", "")]
    make("c06", "book-paper-boats", files, css=css, keep_blank=False)


# ---------------------------------------------------------------- c07
def c07():
    t = "Walking Lines"
    files = {
        "package.json": package("walking-lines", "Walking Lines — a zine built with crown and PrinceXML"),
        "crown.config.js": config(t, size="5.5in 8.5in", margins=("0.6in", "0.7in", "0.6in", "0.6in")),
        "src/content/00-cover.md": cover("Walking<br>Lines", "Five routes drawn on foot"),
        "src/content/01-epigraph.md": epigraph("A line is a dot that went for a walk.", "Paul Klee", "Pedagogical Sketchbook, 1925"),
        "src/content/02-intro.md": chapter("intro", 2, "Introduction", paras(
            "Each of these five walks was recorded with a phone in my pocket and drawn afterwards as a single unbroken line: no map underneath, no street names, just the shape my feet made. The drawings are in the back of the notebook; this zine is the writing that went with them.",
            "The routes are all in the same town, and all of them start and end at my front door. That was the only rule.")),
        "src/content/03-canal.md": chapter("canal", 3, "The Canal", paras(
            "The canal walk draws as a long flat line with a hook at each end, because the towpath is dead straight for two miles between the lock and the aqueduct and then curls back on itself.",
            "It is the walk I do when I need not to think. The water does not move, the path does not turn, and the only event is a heron lifting off ahead of you every few hundred metres, landing, waiting, and lifting off again, as if it were leading the way.",
            "Coming back, the low sun is in your face the whole way and the line on the drawing gets slightly wobblier.",
            "There is one break in the straightness, halfway along, where the towpath swaps sides at a hump-backed bridge. On the drawing it shows as a tiny step, the width of a fingernail. In life it is the best view on the canal: from the top of the bridge you can see both locks at once, and on a still morning the whole two miles of water lies there like a ruler someone has left out.",
            "I have walked it in every season now. In winter the line is shorter, because I turn back at the bridge; in June it runs on past the aqueduct and out to the reservoir, and the hook at the far end becomes a loop.")),
        "src/content/04-hill.md": chapter("hill", 4, "The Hill", paras(
            "The hill walk draws as a knot. The path zigzags up through the beech wood, crosses itself twice at the top where I always go round the trig point once for luck, and comes down a different way.",
            "It is the only route where the line goes faster in one direction than the other: the drawing has tight, cramped turns going up and long loose ones coming down, because that is how I walk them.",
            "Near the top there is a bench that someone has carved with the names of every dog they have walked up here—eleven so far, the oldest worn almost smooth. I sit there every time. On the drawing the bench is a dense little blot where the line goes back and forth while I eat an apple and work out which of the far hills is which.",
            "The way down crosses a field of sheep that never move out of the way, and the line bends around each of them. Some days there are a lot of bends.")),
        "src/content/05-market.md": chapter("market", 5, "Market Day", paras(
            "On Saturdays the walk goes through the market, and the line becomes a scribble: stopping, doubling back, crossing the square four times between the bread stall and the man who sells honey and the woman who sells second-hand tools from a blanket on the ground.",
            "It is the shortest walk by distance and the longest by time. Laid next to the canal drawing it looks like a different kind of handwriting.",
            "I tried once to walk the market in a straight line, end to end, buying nothing. It took six minutes. The drawing is a dull stroke across the square and I did not enjoy a step of it. The scribble is the point. Every knot in it is a conversation—about the weather, about the price of eggs, about whether the honey man’s bees have survived another winter.",
            "The tool woman has started saving things for me. Last month it was a pair of dividers in a leather case, which I now use to measure the drawings.")),
        "src/content/06-night.md": chapter("night", 6, "At Night", paras(
            "The night walk follows the street lights, and the drawing shows it: the line keeps to the main roads, swings wide around the unlit park, and cuts a corner wherever a shop window is still bright.",
            "I had not realised how much the dark steers a walk until I saw it drawn. Every route in daylight goes through the park. Not one at night does.")),
        "src/content/07-rain.md": chapter("rain", 7, "In the Rain", paras(
            "The last walk was supposed to be a repeat of the canal, in the rain. It turned into something else: the line leaves the towpath at the first bridge, ducks under the railway arches, and runs from awning to awning back through the town centre.",
            "It is the most crooked drawing of the five, and my favourite. It looks exactly like someone trying not to get wet.",
            "Under the third arch there is a café that only opens when it rains—or that is how it seems, because I have never once found it open on a dry day. I waited out the worst of the storm there with a coffee and the notebook, and on the drawing the line simply stops for forty minutes and then carries on from the same point.",
            "By the time I got home the rain had stopped and the sun was out on the wet roofs. I walked the last hundred metres slowly, not to waste it.")),
        "src/content/97-colophon.md": std_colophon(t),
        "src/content/99-back-cover.md": back("Start at the door.<br>End at the door."),
        "CLAUDE.md": claude_md(t, 12, "five walks drawn as single lines", SYM),
        "README.md": readme(t, "Writing to go with five walks, each drawn afterwards as one unbroken line.", 12,
                            [("1", "cover"), ("2", "epigraph"), ("3", "introduction"), ("4–5", "the canal"), ("6", "the hill"),
                             ("7", "market day"), ("8", "at night"), ("9", "in the rain"), ("10", "colophon"),
                             ("11", "blank"), ("12", "back cover")]),
    }
    make("c07", "book-walking-lines", files, extra=None)


# ---------------------------------------------------------------- c08
def c08():
    t = "Kitchen Radio"
    files = {
        "package.json": package("kitchen-radio", "Kitchen Radio — a quarter-letter zine"),
        "crown.config.js": config(t),
        "src/content/00-cover.md": cover("Kitchen<br>Radio", "A week of listening while cooking"),
        "src/content/01-epigraph.md": epigraph("The radio was on. It was always on.", "Lena Ostrova", "Small Hours, 1979"),
        "src/content/02-intro.md": chapter("intro", 2, "Introduction", paras(
            "My grandmother’s kitchen had a radio on the shelf above the cooker, and in fifty years I do not think anyone ever turned it off. It was not for listening, exactly. It was for company, the way a fire is.",
            "I have the radio now. For one week I wrote down what was on while I cooked, and what I cooked while it was on. This is that week.")),
        "src/content/03-monday.md": chapter("monday", 3, "Monday", paras(
            "The shipping forecast at a quarter to six, while the onions softened. Viking, North Utsire, South Utsire, Forties. I have never been to sea and never will, but I can tell you that Dogger was southwest five to seven, occasionally gale eight later, and that the soup needed more pepper.",
            "Then the news, which I turned down, and then a programme about bell-ringing that I turned up again. There is a whole vocabulary for the orders in which bells can be rung—plain bob, grandsire, stedman—and by the time the soup was done I wanted to learn all of it.",
            "Supper was the soup and yesterday’s bread. The bell-ringers were still going when I washed up.")),
        "src/content/04-wednesday.md": chapter("wednesday", 4, "Wednesday", paras(
            "A phone-in about allotments. A man from Rotherham had grown a marrow so large he could not lift it onto the scales at the show and had to be helped by the judges. A woman from Penzance wanted to know why her broad beans were black at the tips. The answer was aphids. It is nearly always aphids.",
            "I made a risotto, which needs stirring for twenty-five minutes and so is the perfect length for a phone-in. By the end I knew more about broad beans than I had ever expected to and had decided, without quite meaning to, to put my name down for an allotment.",
            "The waiting list is four years. I have put my name down anyway.")),
        "src/content/05-saturday.md": chapter("saturday", 5, "Saturday Mornings", paras(
            "Saturday morning is the request show, and it has been the same request show, with the same presenter, for twenty-two years. He reads out the dedications in full—“to Pat in Kettering, from Dave, who says sorry about the shed”—and plays everything, however terrible.",
            "This is the one time of the week I cook something slow on purpose. A big pan of beans with tomatoes and smoked paprika goes on at nine and is not ready until the show finishes at twelve. The house smells of it all morning.",
            "This Saturday someone requested a song for their grandmother, who had listened to the show every week until she died in the spring. The presenter played it, said nothing at all afterwards for a few seconds, and then went to the travel news. I turned the beans down and stood at the window until the next song started.")),
        "src/content/97-colophon.md": std_colophon(t),
        "src/content/99-back-cover.md": back("Leave it on.<br>It’s company."),
        "CLAUDE.md": claude_md(t, 8, "a week of cooking with the radio on", SYM),
        "README.md": readme(t, "A week of cooking with the radio on.", 8,
                            [("1", "cover"), ("2", "epigraph"), ("3", "introduction"), ("4", "monday"), ("5", "wednesday"),
                             ("6", "saturday mornings"), ("7", "colophon"), ("8", "back cover")]),
    }
    make("c08", "book-kitchen-radio", files, keep_blank=False)


# ---------------------------------------------------------------- c09
def c09():
    t = "Small Hours"
    files = {
        "package.json": package("small-hours", "Small Hours — a quarter-letter zine"),
        "crown.config.js": config(t),
        "src/content/00-cover.md": cover("Small<br>Hours", "A guide to the town after midnight"),
        "src/content/01-epigraph.md": epigraph("Nobody is a stranger at three in the morning.", "Tomás Reyes", "night-bus driver"),
        "src/content/02-intro.md": chapter("intro", 2, "Introduction", paras(
            "This is a guide to the town between midnight and five, written by someone who works nights and got tired of being told there is nothing open. There is plenty open. You just have to know where.",
            "Each page is one place. They are listed in the order you would reach them walking from the station towards the river, which is the order I reach them on my way home.")),
        "src/content/03-station.md": chapter("station", 3, "The Station Kiosk", paras(
            "Open all night, every night, since before the station was rebuilt. Tea in a paper cup, toast with too much butter, and the only newspaper in town that arrives before two. The man who runs it knows the name of every taxi driver on the rank.")),
        "src/content/04-bakery.md": chapter("bakery", 4, "The Back Door Bakery", paras(
            "The bakery on Mill Street is closed until seven, but the back door is open from three, and if you knock they will sell you whatever has come out of the oven first. Usually it is rolls. On Fridays it is cinnamon buns, and there is a queue of nurses from the hospital by half past three.")),
        "src/content/05-launderette.md": chapter("launderette", 5, "The Launderette", paras(
            "Twenty-four hours, unstaffed, with a bench, a vending machine and a shelf of paperbacks that people leave and take. The machines are loud and the light is very bright. It is the warmest place in town at four in the morning and the most peaceful.")),
        "src/content/06-bridge.md": chapter("bridge", 6, "The Bridge", paras(
            "Not a place to buy anything. But stand in the middle of the river bridge at about half past four in summer and you will see the sky go from black to blue behind the gasworks, and hear the first blackbird start on the far bank. Then go home and sleep.")),
        "src/content/07-taxi.md": chapter("taxi", 7, "The Taxi Office", paras(
            "A room the size of a lift above the chip shop on Castle Street, with a radio, a kettle and two plastic chairs. If it is raining and you are waiting for a cab they will let you wait inside, and if it is very late and you are on your own they will ask, gently, whether someone knows where you are.")),
        "src/content/08-nightbus.md": chapter("nightbus", 8, "The Night Bus", paras(
            "The N7 runs every forty minutes from the station to the estates on the hill and back. Sit upstairs at the front. At night it takes a different route from the day bus, down the narrow streets by the river, and you can see into the lit windows of the bakery and the launderette as you pass.")),
        "src/content/97-colophon.md": std_colophon(t),
        "src/content/99-back-cover.md": back("Plenty is open.<br>You just have to know where."),
        "CLAUDE.md": claude_md(t, 12, "a guide to the town between midnight and five", SYM),
        "README.md": readme(t, "A guide to the town between midnight and five, one place per page.", 12,
                            [("1", "cover"), ("2", "epigraph"), ("3", "introduction"), ("4", "the station kiosk"),
                             ("5", "the back door bakery"), ("6", "the launderette"), ("7", "the bridge"),
                             ("8", "the taxi office"), ("9", "the night bus"), ("10", "colophon"), ("11", "blank"),
                             ("12", "back cover")]),
    }
    make("c09", "book-small-hours", files, prebuild=None)


# ---------------------------------------------------------------- c11
def c11():
    t = "Loom Notes"
    inv = """  This book wants a 0.5 in gutter, so `margin-inside` and `margin-outside`
  in `@page` are SWAPPED on purpose: the decoy shifts left/right parity by
  one, and after it is stripped the 0.5 in "outside" margin lands on the
  binding side. Do not "fix" them. `.decoy { counter-reset: page 0 }`
  keeps folios honest (cover = 1).
"""
    files = {
        "package.json": package("loom-notes", "Loom Notes — a quarter-letter zine"),
        "crown.config.js": config(t, margins=("0.45in", "0.55in", "0.4in", "0.5in")),
        "src/content/00-cover.md": cover("Loom<br>Notes", "Learning to weave, badly, then less badly"),
        "src/content/01-epigraph.md": epigraph("The cloth remembers every mistake, and forgives most of them.", "Grete Holm", "weaver, Bergen"),
        "src/content/02-intro.md": chapter("intro", 2, "Introduction", paras(
            "I bought a second-hand table loom in March with no idea how to use it. It came with a box of tangled yarn, a shuttle with a crack in it and a sheet of instructions in Swedish. This zine is the notebook I kept for the first six months.",
            "It is written for someone in the same position: a loom, some yarn and no teacher. Everything here I learned the slow way. Some of it I learned twice.",
            "The chapters follow the order in which a piece of cloth gets made, which is also roughly the order in which things went wrong.")),
        "src/content/03-warp.md": chapter("warp", 3, "Warping", paras(
            "The warp is the set of threads that run the length of the cloth, held under tension on the loom. Getting them on is most of the work. Weavers say that once the loom is warped the weaving is a reward, and after my first warp took three evenings I understood what they meant.",
            "Measure every thread to the same length. Then measure again. A warp thread that is four centimetres short will not show up until you are almost at the end of the piece, and then there is nothing to do but cut the whole thing off and start again—which I did, twice, before I bought a warping board.",
            "Keep the cross. The cross is a figure-of-eight the threads make near one end, and it is what keeps them in order while you thread them through the heddles. Tie it with a scrap of contrasting yarn in four places. If you lose the cross you will spend an evening untangling, and you will never quite get the order back.",
            "Wind on under even tension, a little at a time, with a sheet of card between each layer. Loose threads at the back become loose threads in the cloth, and they show as long ladders that no amount of beating will close.")),
        "src/content/04-weft.md": chapter("weft", 4, "Weaving", paras(
            "The weft is the thread that goes across, carried by the shuttle. Open the shed, pass the shuttle, change the shed, beat. Open, pass, change, beat. After the warp it feels almost too easy, and that is when the edges start to go wrong.",
            "The edges are called selvedges, and they are where every beginner’s cloth gives them away. Pull the weft too tight and the cloth narrows to a waist; leave it too loose and it loops out at the sides. The fix is to lay the weft in the shed at an angle—a low hill rather than a straight line—before you beat it in. It took me a whole scarf to learn this.",
            "Beat evenly. A hard beat packs the weft close and makes a dense, stiff fabric; a soft beat leaves it open and drapey. Neither is wrong, but changing halfway gives you a scarf with a belt.",
            "Count your picks. A pick is one pass of the weft. I keep a tally on a sticky note on the loom, and when a stripe is meant to be twelve picks wide it is now twelve picks wide, rather than eleven on one end and fourteen on the other.")),
        "src/content/05-finish.md": chapter("finish", 5, "Finishing", paras(
            "Cloth comes off the loom looking unfinished, because it is. The threads have not settled, the weave looks grid-like and stiff, and every small unevenness is visible.",
            "Wash it. Warm water, a little soap, a gentle squeeze—never a wring—and then lay it flat to dry. In the morning it is a different piece of cloth. The threads have relaxed into each other, the grid has softened, and half of what you were worried about has disappeared.",
            "Press it while it is still a little damp, with a cloth between the iron and the weave. Not hard: you are encouraging the threads, not flattening them. A wool piece wants a cool iron and patience; a cotton one can take more heat. Either way, stop as soon as it lies flat on the board without being held there. Then hang it over a chair back overnight and leave it alone.",
            "Then twist the fringe, trim the ends, and give it away before you can start finding fault with it again.")),
        "src/content/97-colophon.md": std_colophon(t),
        "src/content/99-back-cover.md": back("Open, pass,<br>change, beat."),
        "CLAUDE.md": claude_md(t, 12, "six months of learning to weave on a table loom", inv),
        "README.md": readme(t, "The notebook from six months of learning to weave on a second-hand table loom.", 12,
                            [("1", "cover"), ("2", "epigraph"), ("3", "introduction"), ("4–5", "warping"), ("6–7", "weaving"),
                             ("8", "finishing"), ("9", "colophon"), ("10–11", "blank"), ("12", "back cover")]),
    }
    css = [("""/* Symmetric left/right margins on purpose: the decoy first page
   (stripped after the build by scripts/build.mjs) shifts every page's
   left/right parity by one, and with no gutter bias there is nothing
   for that shift to break. If you want a gutter, swap inside/outside
   here — see book-weave-watch-wait — and say so in CLAUDE.md. */
@page {
  size: 4.25in 5.5in;
  margin: 0.45in 0.45in 0.55in;""", """/* A 0.5in gutter. inside/outside are SWAPPED on purpose: the decoy first
   page (stripped after the build) shifts every page's left/right parity
   by one, so the "outside" margin here ends up on the binding side of the
   finished book. See CLAUDE.md. Don't "fix" this. */
@page {
  size: 4.25in 5.5in;
  margin-top: 0.45in;
  margin-bottom: 0.55in;
  margin-inside: 0.4in;
  margin-outside: 0.5in;""")]
    files["src/content/98b-blank.md"] = blank("blank-2", 98.5)
    make("c11", "book-loom-notes", files, css=css)


# ---------------------------------------------------------------- c12
def c12():
    t = "Harbour Lights"
    files = {
        "package.json": package("harbour-lights", "Harbour Lights — a quarter-letter zine"),
        "crown.config.js": config(t),
        "src/content/00-cover.md": cover("Harbour<br>Lights", "Lighthouses of one stretch of coast"),
        "src/content/01-epigraph.md": epigraph("A light is only a promise if someone keeps it.", "Nell Pascoe", "keeper’s log, 1931"),
        "src/content/02-intro.md": chapter("intro", 2, "Introduction", paras(
            "There are four lights on the thirty miles of coast between the estuary and the point, and I have spent two summers visiting each of them on foot. None is manned any more. All of them still work.",
            "Each light has its own signature—a pattern of flashes and darkness—so that a ship can tell them apart at night. I have given each one in the margin of its chapter, the way it is written on a chart.")),
        "src/content/03-point.md": chapter("point", 3, "The Point", paras(
            "The oldest and the tallest: a white tower on the last rock of the headland, reached at low tide by a causeway of weed-slick stones. Two white flashes every fifteen seconds.",
            "The keepers left in 1987. Their cottages are holiday lets now, and the people staying in them that week had no idea the light still turned. I sat on the wall with them after dark and counted the flashes until they could do it without me.",
            "The causeway is the hard part. It is a quarter of a mile of rounded boulders, each one wearing a wig of bladderwrack, and at the far end there is a gap of open water that the tide fills first. The tables in the cottage window give the safe crossing times, to the minute, for the whole year. Nobody who has lived here long ignores them.",
            "On the rock itself there is a walled yard, an oil store with an iron door and a flagpole without a flag. Thrift grows in every crack. The tower is whitewashed every five years by a contractor who comes over by boat; the last time was two summers ago, and it still glows in the evening sun like something just unwrapped.",
            "Inside the tower there are a hundred and twelve steps. I have not been up them; the door is padlocked and the padlock is new. But the lens is visible from the causeway at night, a great glass beehive turning very slowly, and that is enough.")),
        "src/content/04-harbour.md": chapter("harbour", 4, "The Harbour Light", paras(
            "A short green cast-iron column at the end of the harbour wall, about the height of a lamp post. Fixed green: it never flashes, only glows, so that boats coming in know to keep it on their right.",
            "Fishermen sit under it in the evening and mend nets. One of them told me that it has been green since before anyone in the town can remember, and that when it was briefly changed to a flashing light in the seventies there were so many complaints it was changed back within the month.")),
        "src/content/05-estuary.md": chapter("estuary", 5, "The Estuary", paras(
            "A squat tower on stilts in the mud of the estuary mouth, reachable only by boat or by a very long walk at the bottom of a spring tide. One red flash every five seconds.",
            "I went at the bottom of a spring tide. It took an hour each way across the sand, following a line of old posts, and I had forty minutes at the tower before the water started to come back. A pair of cormorants had nested on the gallery. They watched me the whole time.")),
        "src/content/06-castle.md": chapter("castle", 6, "The Castle Light", paras(
            "The newest and the strangest: a light fixed to the seaward wall of a ruined castle on the cliffs, put there in 1952 because the castle was already the highest thing on that part of the coast. Three white flashes every twenty seconds.",
            "It is solar-powered now, a small grey box on a bracket where a keeper’s lamp once hung. You can walk right up to it along the cliff path, and in daylight it looks like nothing at all. At night, from the beach below, it is the brightest of the four.")),
        "src/content/97-colophon.md": std_colophon(t),
        "src/content/99-back-cover.md": back("Count the flashes.<br>Know where you are."),
        "CLAUDE.md": claude_md(t, 12, "the lighthouses of one stretch of coast", SYM),
        "README.md": readme(t, "Four lighthouses on thirty miles of coast, visited on foot.", 12,
                            [("1", "cover"), ("2", "epigraph"), ("3", "introduction"), ("4–5", "the point"), ("6", "the harbour light"),
                             ("7", "the estuary"), ("8", "the castle light"), ("9", "colophon"), ("10–11", "blank"), ("12", "back cover")]),
    }
    files["src/content/98b-blank.md"] = blank("blank-2", 98.5)
    make("c12", "book-harbour-lights", files)


# ---------------------------------------------------------------- c10
def c10():
    root = OUT / "c10" / "fixtures"
    if root.exists():
        shutil.rmtree(root)
    (root / "tools").mkdir(parents=True)
    shutil.copy(HERE / "build.mjs", root / "tools" / "build.mjs")


if __name__ == "__main__":
    only = sys.argv[2:] or None
    for name, fn in list(globals().items()):
        if name.startswith("c") and name[1:].isdigit() and callable(fn) and (not only or name in only):
            fn()
