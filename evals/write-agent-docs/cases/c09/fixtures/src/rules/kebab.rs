use super::{Rule, Violation};
use crate::walker::Entry;

pub struct KebabCase;

impl Rule for KebabCase {
    fn name(&self) -> &'static str {
        "kebab-case"
    }

    fn check(&self, entry: &Entry) -> Option<Violation> {
        let stem = entry.path.file_stem()?.to_str()?;
        let ok = stem.chars().all(|c| c.is_ascii_lowercase() || c.is_ascii_digit() || c == '-');
        if ok {
            return None;
        }
        Some(Violation {
            path: entry.path.clone(),
            rule: self.name(),
            message: format!("`{stem}` is not kebab-case"),
        })
    }
}
