mod rules;
mod settings;
mod walker;

use std::path::PathBuf;

use anyhow::Result;
use clap::{Parser, Subcommand};

#[derive(Parser)]
#[command(name = "tidytree", version)]
struct Cli {
    #[command(subcommand)]
    command: Command,
}

#[derive(Subcommand)]
enum Command {
    /// Check a directory tree against the configured rules.
    Check {
        root: PathBuf,
        #[arg(long, default_value = "tidytree.toml")]
        config: PathBuf,
    },
}

fn main() -> Result<()> {
    let cli = Cli::parse();
    match cli.command {
        Command::Check { root, config } => {
            let settings = settings::load(&config)?;
            let active = rules::from_settings(&settings);
            let mut violations = Vec::new();
            for entry in walker::walk(&root)? {
                for rule in &active {
                    if let Some(v) = rule.check(&entry) {
                        violations.push(v);
                    }
                }
            }
            for v in &violations {
                println!("{}: {} [{}]", v.path.display(), v.message, v.rule);
            }
            if !violations.is_empty() {
                std::process::exit(1);
            }
            Ok(())
        }
    }
}
