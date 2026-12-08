mod depth;
mod kebab;
mod size;

use std::path::PathBuf;

use crate::settings::Settings;
use crate::walker::Entry;

#[derive(Debug)]
pub struct Violation {
    pub path: PathBuf,
    pub rule: &'static str,
    pub message: String,
}

pub trait Rule {
    fn name(&self) -> &'static str;
    fn check(&self, entry: &Entry) -> Option<Violation>;
}

pub fn from_settings(settings: &Settings) -> Vec<Box<dyn Rule>> {
    let mut rules: Vec<Box<dyn Rule>> = Vec::new();
    if settings.kebab_case {
        rules.push(Box::new(kebab::KebabCase));
    }
    if let Some(limit) = settings.max_file_bytes {
        rules.push(Box::new(size::MaxFileBytes(limit)));
    }
    if let Some(limit) = settings.max_depth {
        rules.push(Box::new(depth::MaxDepth(limit)));
    }
    rules
}
