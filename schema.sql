-- ESI Exata Headless Commerce - PostgreSQL schema (sem variações)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'customer', -- customer | org_admin | admin
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE orgs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  cnpj TEXT,
  price_list TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE user_orgs (
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  org_id UUID REFERENCES orgs(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, org_id)
);

CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  parent_id UUID REFERENCES categories(id)
);

CREATE TABLE products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  sku TEXT UNIQUE NOT NULL,
  description TEXT,
  price NUMERIC(12,2) NOT NULL,
  stock INT NOT NULL DEFAULT 0,
  image_url TEXT,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  category_id UUID REFERENCES categories(id),
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE INDEX idx_products_active ON products(active);
CREATE INDEX idx_products_category ON products(category_id);
CREATE INDEX idx_products_name_trgm ON products USING GIN (name gin_trgm_ops);

CREATE TABLE coupons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  code TEXT UNIQUE NOT NULL,
  percentage NUMERIC(5,2), -- ex: 10.00 = 10%
  amount NUMERIC(12,2),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  expires_at TIMESTAMP
);

CREATE TABLE carts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  coupon_id UUID REFERENCES coupons(id),
  created_at TIMESTAMP NOT NULL DEFAULT now(),
  updated_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE cart_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  cart_id UUID REFERENCES carts(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INT NOT NULL CHECK (quantity > 0),
  price NUMERIC(12,2) NOT NULL
);

CREATE UNIQUE INDEX uniq_cart_product ON cart_items(cart_id, product_id);

CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id),
  org_id UUID REFERENCES orgs(id),
  status TEXT NOT NULL DEFAULT 'pending', -- pending | awaiting_payment | paid | canceled | fulfilled
  subtotal NUMERIC(12,2) NOT NULL DEFAULT 0,
  shipping NUMERIC(12,2) NOT NULL DEFAULT 0,
  discount NUMERIC(12,2) NOT NULL DEFAULT 0,
  total NUMERIC(12,2) NOT NULL DEFAULT 0,
  payment_method TEXT NOT NULL, -- pix | card
  shipping_postal_code TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id),
  quantity INT NOT NULL,
  price NUMERIC(12,2) NOT NULL
);

CREATE TABLE payment_intents (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  method TEXT NOT NULL, -- pix | card
  status TEXT NOT NULL DEFAULT 'requires_payment_method',
  pix_qr TEXT,
  gateway_reference TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT now()
);

CREATE TABLE webhooks_log (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  provider TEXT NOT NULL, -- pagarme | mercadopago | bling
  payload JSONB NOT NULL,
  signature TEXT,
  received_at TIMESTAMP NOT NULL DEFAULT now()
);

-- Views úteis
CREATE VIEW v_products_public AS
SELECT id, name, sku, description, price, stock, image_url, active, category_id
FROM products
WHERE active = TRUE;

CREATE VIEW v_orders_summary AS
SELECT o.id, o.status, o.total, o.payment_method, o.created_at,
       COUNT(oi.id) AS items, SUM(oi.quantity) AS qty
FROM orders o
LEFT JOIN order_items oi ON oi.order_id = o.id
GROUP BY o.id;
