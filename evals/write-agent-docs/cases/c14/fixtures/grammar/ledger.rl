# Ragel grammar for the ledger format. Edit this, then `bundle exec rake grammar`.
%%{
  machine ledger;
  date    = digit{4} '-' digit{2} '-' digit{2};
  account = (alnum | ':' | ' ')+;
  amount  = '-'? digit+ ('.' digit+)?;
  main := |*
    date => { emit(:date) };
    account => { emit(:account) };
    amount => { emit(:amount) };
    space;
  *|;
}%%
