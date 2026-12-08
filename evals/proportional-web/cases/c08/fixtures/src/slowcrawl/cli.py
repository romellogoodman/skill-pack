"""slowcrawl command line entry point."""
import argparse


def build_parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(prog="slowcrawl", description="A polite website archiver")
    p.add_argument("url", help="start URL")
    p.add_argument("--out", default="./mirror", help="output directory")
    p.add_argument("--delay", type=float, default=2.0, help="seconds between requests")
    p.add_argument("--depth", type=int, default=3, help="maximum link depth")
    p.add_argument("--resume", action="store_true", help="continue an interrupted crawl")
    return p


def main() -> None:
    args = build_parser().parse_args()
    print(f"would crawl {args.url} into {args.out}")


if __name__ == "__main__":
    main()
