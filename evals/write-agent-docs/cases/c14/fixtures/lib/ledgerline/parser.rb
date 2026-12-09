module Ledgerline
  Posting = Struct.new(:account, :amount, :commodity, keyword_init: true)
  Transaction = Struct.new(:date, :payee, :postings, :line, keyword_init: true)

  class Parser
    def initialize(source, filename: "(string)")
      @tokens = Generated::Lexer.new(source).tokens
      @filename = filename
    end

    def parse
      transactions = []
      current = nil
      @tokens.each do |tok|
        case tok.type
        when :date
          current = Transaction.new(date: tok.value, payee: nil, postings: [], line: tok.line)
          transactions << current
        when :payee
          current.payee = tok.value
        when :posting
          account, amount, commodity = tok.value
          current.postings << Posting.new(account: account, amount: amount && BigDecimal(amount), commodity: commodity)
        end
      end
      transactions
    end
  end
end
