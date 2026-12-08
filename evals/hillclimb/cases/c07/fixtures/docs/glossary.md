# Finance glossary (Northgate Supply)

- **Gross revenue**: the sum of `sale` rows.
- **Net revenue**: gross revenue minus refunds, i.e. the sum of `sale` and `refund` rows (refund amounts are stored as negatives). A refund counts in the month of the refund row's date.
- **Order**: one `sale` row. A refund row reuses the order_id of the sale it refunds and is not a new order.
- **Q3**: July, August and September.
- **Regions**: UK, EMEA (Europe excluding the UK, Middle East, Africa), AMER.
