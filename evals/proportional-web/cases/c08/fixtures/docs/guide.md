# The slowcrawl guide

*Kofi Asante, for version 0.4*

## Why another archiver

Most tools for copying a website are built for speed. They open dozens of connections, ignore what the site asks of robots, and finish in minutes. That is fine when the site is yours. It is rude when it belongs to a volunteer who pays for bandwidth out of pocket, and those are exactly the sites most worth archiving: the club newsletter, the local history society, the one-person reference work that will vanish when its author stops paying for hosting.

slowcrawl is built for those sites. It makes one request at a time, waits between requests, and stops when the site tells it to. A crawl that would take four minutes with another tool takes an afternoon. Nobody on the other end notices, which is the point.

## A first crawl

Give it a starting address and a directory to write into:

```sh
slowcrawl https://example.org --out ./mirror
```

It fetches the start page, follows links on the same host to a depth of three, and writes each page to a file whose path mirrors the URL. Images and stylesheets are saved alongside. Nothing is rewritten: the files on disk are the bytes the server sent.

When the crawl ends you will find a file named `crawl.log` in the output directory. It lists every address requested, the status the server returned, and the time. Keep it with the mirror. In ten years it will be the only evidence of when the copy was made.

## Being polite

Three settings control how the crawler behaves toward the site.

The first is the delay between requests, set with `--delay` and counted in seconds. The default is two. For a small site on shared hosting, ten is kinder and costs you nothing but time.

The second is `robots.txt`, which slowcrawl always obeys and offers no option to ignore. If a site disallows the pages you want, write to its owner. In my experience they nearly always say yes, and often send a tidier copy than a crawl would have produced.

The third is depth, set with `--depth`. A depth of one fetches the start page and the pages it links to, and no further. Raise it slowly. Calendars and search pages can generate links without end, and a crawler that follows them will still be running next week.

## Stopping and resuming

Interrupt a crawl with Ctrl-C at any time. Pages already written are complete; slowcrawl never leaves a half-written file. To carry on later, run the same command with `--resume`:

```sh
slowcrawl https://example.org --out ./mirror --resume
```

It reads `crawl.log`, skips what it already has, and continues from where it stopped.

If something behaves oddly, the [FAQ](faq.md) covers the usual causes.
