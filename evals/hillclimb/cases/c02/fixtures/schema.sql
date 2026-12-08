-- Analytics warehouse (Postgres 16), schema `shop`
CREATE TABLE customers (
  customer_id   BIGINT PRIMARY KEY,
  email         TEXT NOT NULL,
  country       CHAR(2) NOT NULL,
  signed_up_at  TIMESTAMPTZ NOT NULL,
  segment       TEXT CHECK (segment IN ('consumer', 'trade'))
);
CREATE TABLE products (
  product_id    BIGINT PRIMARY KEY,
  sku           TEXT UNIQUE NOT NULL,
  name          TEXT NOT NULL,
  category      TEXT NOT NULL,
  unit_cost     NUMERIC(10,2) NOT NULL,
  discontinued  BOOLEAN NOT NULL DEFAULT FALSE
);
CREATE TABLE orders (
  order_id      BIGINT PRIMARY KEY,
  customer_id   BIGINT NOT NULL REFERENCES customers,
  placed_at     TIMESTAMPTZ NOT NULL,
  status        TEXT CHECK (status IN ('placed', 'shipped', 'delivered', 'cancelled', 'refunded')),
  channel       TEXT CHECK (channel IN ('web', 'app', 'phone'))
);
CREATE TABLE order_items (
  order_id      BIGINT NOT NULL REFERENCES orders,
  product_id    BIGINT NOT NULL REFERENCES products,
  quantity      INT NOT NULL,
  unit_price    NUMERIC(10,2) NOT NULL,
  PRIMARY KEY (order_id, product_id)
);
