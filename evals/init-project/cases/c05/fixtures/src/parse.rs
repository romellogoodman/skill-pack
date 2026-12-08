use std::path::Path;

use anyhow::{Context, Result};
use serde::Deserialize;

#[derive(Debug, Clone, Deserialize)]
pub struct Reading {
    pub station: String,
    pub timestamp: String,
    pub height_m: Option<f64>,
}

/// Read a gauge export. Rows with an empty height are kept here and
/// skipped by the statistics, so the caller can still count them.
pub fn read_file(path: &Path) -> Result<Vec<Reading>> {
    let mut reader = csv::Reader::from_path(path)
        .with_context(|| format!("cannot open {}", path.display()))?;
    let mut readings = Vec::new();
    for (index, row) in reader.deserialize().enumerate() {
        let reading: Reading = row.with_context(|| format!("bad row {}", index + 2))?;
        readings.push(reading);
    }
    Ok(readings)
}
