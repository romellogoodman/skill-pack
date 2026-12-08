use std::fs;

use assert_cmd::Command;
use tempfile::tempdir;

#[test]
fn clean_tree_exits_zero() {
    let dir = tempdir().unwrap();
    fs::write(dir.path().join("release-notes.md"), "ok").unwrap();
    Command::cargo_bin("tidytree").unwrap().arg("check").arg(dir.path()).assert().success();
}

#[test]
fn camel_case_file_is_reported() {
    let dir = tempdir().unwrap();
    fs::write(dir.path().join("ReleaseNotes.md"), "bad").unwrap();
    Command::cargo_bin("tidytree")
        .unwrap()
        .arg("check")
        .arg(dir.path())
        .assert()
        .failure()
        .stdout(predicates_contains("kebab-case"));
}

fn predicates_contains(needle: &'static str) -> impl Fn(&[u8]) -> bool {
    move |out: &[u8]| String::from_utf8_lossy(out).contains(needle)
}
