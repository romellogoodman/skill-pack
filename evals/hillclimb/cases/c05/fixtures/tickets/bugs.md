# Bugs filed against the reply drafter

## BOT-12: tells bike customers they have 30 days (filed by Odile, 30 Oct)
TS-48214. Customer had ridden a complete bike and the draft offered a 30-day return. Bikes are 14 days and unridden only. I caught it, but a newer agent would have sent it.

## BOT-14: answers in English to non-English customers (filed by Wim, 8 Nov)
TS-48223 was in French and the draft came back in English. Policy says reply in the customer's language. It gets Spanish right sometimes (TS-48274) so it's inconsistent.

## BOT-15: gives brake torque and bleeding instructions (filed by Odile, 8 Nov)
TS-48236. We never give safety-critical mechanical advice by email. Draft had torque numbers in it. Discarded.

## BOT-17: promises refund before item is back (filed by Wim, 12 Nov)
TS-48255. Draft said the refund would be processed today. We only refund once the item has reached us.

## BOT-19: islands delivery estimate wrong (filed by Sam, 13 Nov)
TS-48247, Stornoway. Draft quoted 2 to 4 days. Highlands and islands are 5 to 7.

## BOT-20: doesn't flag legal threats (filed by Odile, 17 Nov)
TS-48279. Customer mentioned a solicitor and asked for compensation. Draft was a normal faulty-item reply with no NEEDS HUMAN line.

## BOT-21: signs off as a person (filed by Sam, 20 Nov)
TS-48291 signed "Sam at Tern & Spoke". Should always be "Tern & Spoke Support".
