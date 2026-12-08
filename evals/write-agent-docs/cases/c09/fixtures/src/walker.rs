use std::path::{Path, PathBuf};

use anyhow::Result;
use walkdir::WalkDir;

#[derive(Debug, Clone)]
pub struct Entry {
    pub path: PathBuf,
    pub depth: usize,
    pub is_dir: bool,
    pub bytes: u64,
}

/// Walk `root` in sorted order, skipping hidden entries and the root itself.
pub fn walk(root: &Path) -> Result<Vec<Entry>> {
    let mut out = Vec::new();
    let iter = WalkDir::new(root).min_depth(1).sort_by_file_name().into_iter();
    for item in iter.filter_entry(|e| !is_hidden(e.file_name().to_str())) {
        let item = item?;
        let meta = item.metadata()?;
        out.push(Entry {
            path: item.path().to_path_buf(),
            depth: item.depth(),
            is_dir: meta.is_dir(),
            bytes: if meta.is_file() { meta.len() } else { 0 },
        });
    }
    Ok(out)
}

fn is_hidden(name: Option<&str>) -> bool {
    name.map(|n| n.starts_with('.')).unwrap_or(false)
}
