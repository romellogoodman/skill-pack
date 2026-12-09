require "bigdecimal"
require_relative "ledgerline/version"
require_relative "ledgerline/generated/lexer"
require_relative "ledgerline/parser"
require_relative "ledgerline/balance"

module Ledgerline
  class Error < StandardError; end

  def self.load(path)
    Parser.new(File.read(path), filename: path).parse
  end
end
