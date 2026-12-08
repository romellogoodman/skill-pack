use super::{Rule, Violation};
use crate::walker::Entry;

pub struct MaxDepth(pub usize);

impl Rule for MaxDepth {
    fn name(&self) -> &'static str {
        "max-depth"
    }

    fn check(&self, entry: &Entry) -> Option<Violation> {
        if !entry.is_dir || entry.depth <= self.0 {
            return None;
        }
        Some(Violation {
            path: entry.path.clone(),
            rule: self.name(),
            message: format!("nested {} levels deep, limit is {}", entry.depth, self.0),
        })
    }
}
