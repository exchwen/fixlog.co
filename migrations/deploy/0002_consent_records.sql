CREATE TABLE IF NOT EXISTS consent_records (
    id TEXT PRIMARY KEY,
    subject_type TEXT NOT NULL,
    subject_id TEXT,
    company_slug TEXT,
    consent_type TEXT NOT NULL,
    consent_version TEXT NOT NULL,
    accepted INTEGER NOT NULL,
    accepted_at TEXT,
    ip_address TEXT,
    user_agent TEXT,
    source TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
