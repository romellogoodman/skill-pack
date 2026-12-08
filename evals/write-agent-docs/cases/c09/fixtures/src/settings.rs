use std::fs;
use std::path::Path;

use anyhow::{Context, Result};
use serde::Deserialize;

#[derive(Debug, Deserialize)]
#[serde(default)]
pub struct Settings {
    pub kebab_case: bool,
    pub max_file_bytes: Option<u64>,
    pub max_depth: Option<usize>,
}

impl Default for Settings {
    fn default() -> Self {
        Self { kebab_case: true, max_file_bytes: None, max_depth: Some(6) }
    }
}

/// A missing config file is not an error: the defaults apply.
pub fn load(path: &Path) -> Result<Settings> {
    if !path.exists() {
        return Ok(Settings::default());
    }
    let text = fs::read_to_string(path).with_context(|| format!("reading {}", path.display()))?;
    toml::from_str(&text).with_context(|| format!("parsing {}", path.display()))
}
