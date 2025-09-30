-- PPFS Digital Client Onboarding System Database Initialization
-- This script creates the database and sets up initial configuration

-- Create database if it doesn't exist
-- (This is handled by Docker, but included for reference)
-- CREATE DATABASE ppfs_onboarding;

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Set timezone
SET timezone = 'UTC';

-- Create audit log table first (referenced by other tables)
CREATE TABLE IF NOT EXISTS audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id VARCHAR(255) NOT NULL,
    user_role VARCHAR(100) NOT NULL,
    action VARCHAR(50) NOT NULL,
    entity_type VARCHAR(50) NOT NULL,
    entity_id VARCHAR(255) NOT NULL,
    field_name VARCHAR(255),
    old_value TEXT,
    new_value TEXT,
    ip_address VARCHAR(45) NOT NULL,
    user_agent TEXT NOT NULL,
    session_id VARCHAR(255),
    context JSONB,
    is_successful BOOLEAN DEFAULT TRUE,
    error_message TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for audit logs
CREATE INDEX IF NOT EXISTS idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON audit_logs(action);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at);

-- Create clients table
CREATE TABLE IF NOT EXISTS clients (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    crm_id VARCHAR(255),
    client_type VARCHAR(20) NOT NULL CHECK (client_type IN ('Individual', 'Joint')),
    status VARCHAR(20) NOT NULL DEFAULT 'Draft' CHECK (status IN ('Draft', 'InProgress', 'AwaitingSignature', 'Completed', 'Expired')),
    primary_email VARCHAR(255) NOT NULL,
    secondary_email VARCHAR(255),
    session_token VARCHAR(500),
    session_expiry TIMESTAMP,
    last_activity TIMESTAMP,
    created_by VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create client_profiles table
CREATE TABLE IF NOT EXISTS client_profiles (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
    role VARCHAR(20) NOT NULL CHECK (role IN ('Primary', 'Secondary')),
    first_name VARCHAR(100) NOT NULL,
    surname VARCHAR(100) NOT NULL,
    date_of_birth DATE NOT NULL,
    pps_number VARCHAR(20) NOT NULL,
    email VARCHAR(255) NOT NULL,
    mobile VARCHAR(20) NOT NULL,
    address_line1 VARCHAR(255) NOT NULL,
    address_line2 VARCHAR(255),
    city VARCHAR(100) NOT NULL,
    county VARCHAR(100) NOT NULL,
    eircode VARCHAR(10) NOT NULL,
    country VARCHAR(100) DEFAULT 'Ireland',
    tax_residency VARCHAR(20) DEFAULT 'Ireland' CHECK (tax_residency IN ('Ireland', 'Other')),
    is_smoker BOOLEAN DEFAULT FALSE,
    health_status VARCHAR(50) DEFAULT 'Good' CHECK (health_status IN ('Excellent', 'Good', 'Fair', 'Poor', 'Pre-existing conditions')),
    health_conditions TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create other tables with similar structure...
-- (The TypeORM entities will handle the actual table creation)

-- Insert sample data for testing
INSERT INTO clients (id, client_type, primary_email, created_by) VALUES 
('550e8400-e29b-41d4-a716-446655440000', 'Individual', 'test@example.com', 'admin')
ON CONFLICT (id) DO NOTHING;

-- Create a function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_clients_updated_at BEFORE UPDATE ON clients FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_client_profiles_updated_at BEFORE UPDATE ON client_profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Grant permissions
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO ppfs_user;
GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO ppfs_user;





