module Ledgerline
  # Fills in at most one elided amount per transaction and checks that
  # each commodity sums to zero. Amounts are BigDecimal, never Float.
  module Balance
    def self.check!(txn)
      missing = txn.postings.select { |p| p.amount.nil? }
      raise Error, "#{txn.line}: more than one posting without an amount" if missing.size > 1

      sums = Hash.new(BigDecimal("0"))
      txn.postings.each { |p| sums[p.commodity] += p.amount if p.amount }
      if missing.size == 1 && sums.size == 1
        commodity, total = sums.first
        missing.first.amount = -total
        missing.first.commodity = commodity
        sums[commodity] = BigDecimal("0")
      end
      unbalanced = sums.reject { |_, v| v.zero? }
      raise Error, "#{txn.line}: does not balance (#{unbalanced})" unless unbalanced.empty?
      txn
    end
  end
end
