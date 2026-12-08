use super::{Rule, Violation};
use crate::walker::Entry;

pub struct MaxFileBytes(pub u64);

impl Rule for MaxFileBytes {
    fn name(&self) -> &'static str {
        "max-file-bytes"
    }

    fn check(&self, entry: &Entry) -> Option<Violation> {
        if entry.is_dir || entry.bytes <= self.0 {
            return None;
        }
        Some(Violation {
            path: entry.path.clone(),
            rule: self.name(),
            message: format!("{} bytes exceeds the limit of {}", entry.bytes, self.0),
        })
    }
}
