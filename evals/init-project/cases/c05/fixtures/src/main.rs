mod parse;
mod stats;

use std::path::PathBuf;

use anyhow::Result;
use clap::{Parser, Subcommand};

#[derive(Parser)]
#[command(name = "tidelog", version, about = "Summarise tide gauge CSV exports")]
struct Cli {
    #[command(subcommand)]
    command: Command,
}

#[derive(Subcommand)]
enum Command {
    /// Print highest, lowest and range per station
    Summary {
        /// CSV export from the gauge
        file: PathBuf,
        /// Only report this station
        #[arg(long)]
        station: Option<String>,
    },
}

fn main() -> Result<()> {
    let cli = Cli::parse();
    match cli.command {
        Command::Summary { file, station } => {
            let readings = parse::read_file(&file)?;
            for summary in stats::summarise(&readings, station.as_deref()) {
                println!(
                    "{}  high {:.2} m  low {:.2} m  range {:.2} m  ({} readings)",
                    summary.station,
                    summary.high,
                    summary.low,
                    summary.high - summary.low,
                    summary.count
                );
            }
        }
    }
    Ok(())
}
