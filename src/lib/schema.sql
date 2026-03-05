-- Initialize necessary tables for Melam Festival Booking

CREATE TABLE categories (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE troops (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  category_id UUID REFERENCES categories(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

CREATE TABLE bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  event_date DATE NOT NULL,
  location TEXT NOT NULL,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  troop_id UUID REFERENCES troops(id) ON DELETE SET NULL,
  notes TEXT,
  status TEXT DEFAULT 'Processing' NOT NULL,
  admin_notes TEXT,
  contract_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Seed some initial categories
INSERT INTO categories (name) VALUES ('Band Troops'), ('Chenda Melam'), ('Sound Systems');

-- Configure RLS Settings
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE troops ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

-- Categories Policies
CREATE POLICY "Public categories are viewable by everyone." ON categories FOR SELECT USING (true);
CREATE POLICY "Categories are editable by authenticated users." ON categories FOR ALL USING (auth.role() = 'authenticated');

-- Troops Policies
CREATE POLICY "Troops are viewable by everyone." ON troops FOR SELECT USING (true);
CREATE POLICY "Troops are editable by authenticated users." ON troops FOR ALL USING (auth.role() = 'authenticated');

-- Bookings Policies: Public can insert, Auth can do everything, no public select
CREATE POLICY "Anyone can insert bookings" ON bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Authenticated users have full access to bookings" ON bookings FOR ALL USING (auth.role() = 'authenticated');

-- Setup Storage for Contracts
INSERT INTO storage.buckets (id, name, public) VALUES ('contracts', 'contracts', false)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Authenticated users can upload contracts" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'contracts' AND auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can view contracts" ON storage.objects FOR SELECT USING (bucket_id = 'contracts' AND auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can update contracts" ON storage.objects FOR UPDATE USING (bucket_id = 'contracts' AND auth.role() = 'authenticated');
CREATE POLICY "Authenticated users can delete contracts" ON storage.objects FOR DELETE USING (bucket_id = 'contracts' AND auth.role() = 'authenticated');
