use std::collections::BTreeMap;

use crate::parse::Reading;

#[derive(Debug, PartialEq)]
pub struct Summary {
    pub station: String,
    pub high: f64,
    pub low: f64,
    pub count: usize,
}

pub fn summarise(readings: &[Reading], only: Option<&str>) -> Vec<Summary> {
    let mut by_station: BTreeMap<&str, Vec<f64>> = BTreeMap::new();
    for reading in readings {
        if only.is_some_and(|station| station != reading.station) {
            continue;
        }
        if let Some(height) = reading.height_m {
            by_station.entry(&reading.station).or_default().push(height);
        }
    }
    by_station
        .into_iter()
        .map(|(station, heights)| Summary {
            station: station.to_string(),
            high: heights.iter().copied().fold(f64::MIN, f64::max),
            low: heights.iter().copied().fold(f64::MAX, f64::min),
            count: heights.len(),
        })
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn reading(station: &str, height: Option<f64>) -> Reading {
        Reading {
            station: station.to_string(),
            timestamp: "2026-03-01T00:00:00Z".to_string(),
            height_m: height,
        }
    }

    #[test]
    fn skips_missing_heights() {
        let readings = [reading("A", Some(1.0)), reading("A", None), reading("A", Some(3.5))];
        let summaries = summarise(&readings, None);
        assert_eq!(summaries[0].count, 2);
        assert_eq!(summaries[0].high, 3.5);
    }
}
