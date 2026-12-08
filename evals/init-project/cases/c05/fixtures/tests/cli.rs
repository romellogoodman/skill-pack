use assert_cmd::Command;
use predicates::prelude::*;
use predicates::str::contains;

#[test]
fn summary_reports_each_station() {
    Command::cargo_bin("tidelog")
        .unwrap()
        .args(["summary", "testdata/sample.csv"])
        .assert()
        .success()
        .stdout(contains("HBR-01  high 2.41 m  low 0.38 m"))
        .stdout(contains("HBR-02"));
}

#[test]
fn station_filter_hides_the_others() {
    Command::cargo_bin("tidelog")
        .unwrap()
        .args(["summary", "--station", "HBR-02", "testdata/sample.csv"])
        .assert()
        .success()
        .stdout(contains("HBR-02"))
        .stdout(contains("HBR-01").not());
}
