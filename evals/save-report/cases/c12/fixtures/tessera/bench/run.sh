#!/bin/sh
cargo bench --bench tiles -- --output-format json > "bench/results-$(uname -m).json"
