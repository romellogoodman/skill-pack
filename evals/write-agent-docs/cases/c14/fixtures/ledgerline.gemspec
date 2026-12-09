require_relative "lib/ledgerline/version"

Gem::Specification.new do |spec|
  spec.name = "ledgerline"
  spec.version = Ledgerline::VERSION
  spec.summary = "Parse and balance plain-text double-entry ledger files."
  spec.authors = ["Ledgerline maintainers"]
  spec.license = "MIT"
  spec.required_ruby_version = ">= 3.2"
  spec.files = Dir["lib/**/*.rb", "exe/*", "README.md"]
  spec.bindir = "exe"
  spec.executables = ["ledgerline"]
  spec.add_dependency "bigdecimal", "~> 3.1"
end
