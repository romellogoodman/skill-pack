#!/usr/bin/env python3
"""Pull episode show notes from the podcast site into notes/."""
import json, sys

SELECTORS = json.load(open('selectors.json'))


def main(url):
    print(f'would fetch {url} using {SELECTORS["episode"]}')


if __name__ == '__main__':
    main(sys.argv[1])
