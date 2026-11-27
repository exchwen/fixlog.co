CREATE TABLE IF NOT EXISTS system_settings (
  key TEXT PRIMARY KEY,
  value TEXT
);

INSERT OR IGNORE INTO system_settings (key, value)
VALUES
  ('global_pricing_tiers', '[{"id":"1-20","minElevators":1,"maxElevators":20,"monthlyPrice":0,"annualPrice":0},{"id":"21-50","minElevators":21,"maxElevators":50,"monthlyPrice":825,"annualPrice":9000},{"id":"51-100","minElevators":51,"maxElevators":100,"monthlyPrice":1375,"annualPrice":15000},{"id":"101-250","minElevators":101,"maxElevators":250,"monthlyPrice":2200,"annualPrice":24000},{"id":"251-499","minElevators":251,"maxElevators":499,"monthlyPrice":3300,"annualPrice":36000}]'),
  ('global_pricing_updated_at', strftime('%Y-%m-%dT%H:%M:%fZ', 'now'));
