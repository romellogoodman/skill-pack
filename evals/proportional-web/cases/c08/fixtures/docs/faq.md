# Frequently asked questions

## The crawl stopped after one page. Why?

Almost always because the links on the start page point to a different host, for example `www.example.org` when you started from `example.org`. slowcrawl stays on the host you gave it. Start from the address the site actually uses.

## Can I make it faster?

You can lower `--delay`, down to zero. Please do not, unless the site is your own.

## Does it run JavaScript?

No. It saves what the server sends. A site that builds its pages in the browser will be archived as a set of nearly empty files, and slowcrawl is the wrong tool for it.

## Where is the list of what was fetched?

In `crawl.log`, in the output directory. The [guide](guide.md) explains its format.
