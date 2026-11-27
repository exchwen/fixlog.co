ALTER TABLE companies ADD COLUMN billing_interval TEXT NOT NULL DEFAULT 'monthly';
ALTER TABLE companies ADD COLUMN pending_billing_interval TEXT;
ALTER TABLE companies ADD COLUMN billing_period_start TEXT;
ALTER TABLE companies ADD COLUMN pending_prorata_amount REAL NOT NULL DEFAULT 0;
ALTER TABLE companies ADD COLUMN pending_prorata_tier TEXT;
ALTER TABLE companies ADD COLUMN custom_monthly_price REAL;
ALTER TABLE companies ADD COLUMN custom_annual_price REAL;

CREATE INDEX IF NOT EXISTS idx_assets_company_slug
  ON assets (company_slug);
