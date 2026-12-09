require "ledgerline"

RSpec.describe Ledgerline::Balance do
  it "fills in a single elided amount" do
    txn = Ledgerline.load(File.join(__dir__, "fixtures/simple.ledger")).first
    Ledgerline::Balance.check!(txn)
    expect(txn.postings.last.amount).to eq(BigDecimal("-12.50"))
  end
end
