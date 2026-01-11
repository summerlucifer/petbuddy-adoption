-- Drop tables if exists to ensure clean slate
DROP TABLE IF EXISTS adoption_applications;
DROP TABLE IF EXISTS favorites;
DROP TABLE IF EXISTS messages;
DROP TABLE IF EXISTS shelters;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS pets;

-- 1. Create 'users' table
CREATE TABLE users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  avatar text,
  created_at timestamptz DEFAULT now()
);

-- 2. Create 'shelters' table
CREATE TABLE shelters (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  logo text,
  note text,
  created_at timestamptz DEFAULT now()
);

-- 3. Create 'pets' table
CREATE TABLE pets (
  id text PRIMARY KEY,
  name text NOT NULL,
  species text NOT NULL,
  age text,
  distance text,
  image text,
  breed text,
  gender text,
  weight text,
  location text,
  status text, -- available, adopted, pending
  tags text[],
  description text,
  shelter jsonb, -- Keeping this for frontend compatibility despite 'shelters' table existing
  "themeColor" text,
  created_at timestamptz DEFAULT now()
);

-- 4. Create 'adoption_applications' table
CREATE TABLE adoption_applications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pet_id text REFERENCES pets(id),
  user_id uuid REFERENCES users(id),
  applicant_name text NOT NULL,
  email text NOT NULL,
  message text,
  status text DEFAULT 'pending', -- pending, approved, rejected
  created_at timestamptz DEFAULT now()
);

-- 5. Create 'favorites' table
CREATE TABLE favorites (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id),
  pet_id text REFERENCES pets(id),
  created_at timestamptz DEFAULT now()
);

-- 6. Create 'messages' table
CREATE TABLE messages (
  id text PRIMARY KEY, -- Using text id to match frontend 'Date.now().toString()' or similar
  sender_id uuid REFERENCES users(id), -- Optional link to user
  receiver_id uuid REFERENCES users(id), -- Optional link to user
  sender_name text, -- For display if no user link
  avatar text,
  content text,
  time text, -- Storing display string like "刚刚" or timestamp
  unread boolean DEFAULT true,
  type text CHECK (type IN ('system', 'chat')),
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE shelters ENABLE ROW LEVEL SECURITY;
ALTER TABLE pets ENABLE ROW LEVEL SECURITY;
ALTER TABLE adoption_applications ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

-- Create public access policies (For development/demo purposes)
CREATE POLICY "Public read access" ON users FOR SELECT USING (true);
CREATE POLICY "Public read access" ON shelters FOR SELECT USING (true);
CREATE POLICY "Public read access" ON pets FOR SELECT USING (true);
CREATE POLICY "Public read access" ON adoption_applications FOR SELECT USING (true);
CREATE POLICY "Public insert access" ON adoption_applications FOR INSERT WITH CHECK (true);
CREATE POLICY "Public read access" ON favorites FOR SELECT USING (true);
CREATE POLICY "Public read access" ON messages FOR SELECT USING (true);

-- Insert Seed Data (Pets)
INSERT INTO pets (id, name, species, age, distance, image, breed, gender, weight, location, status, tags, description, shelter, "themeColor")
VALUES
(
  'buddy',
  '布迪 (Buddy)',
  'dog',
  '2岁',
  '2.5公里',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD-yL4i12TlpfQM8E73Bke2kst6hmlxF5-9XRe2I87z5V1LCen00t3S9ccxEsVpk90gNoSduqYyHxRYCm4jvd9blwbDnFHNTNasxf4ZRC-M9k-NYW9qJ2R89_mTLM-0AMABhoU8Rzz-qbQE5ZAOom2A4R943embnvxTu_qIOJJizI9UVN4pxzXzFKDj36yiSY2U3Hl3kdgSFgFCCnHtGa153wioLVwjfuLs81qBFTgXu0EeIeE0v7fL_rxaSlwKnvui3WmXzCpWoNSH',
  '金毛混血',
  'Male',
  '24公斤',
  '洛杉矶',
  'available',
  ARRAY['已接种疫苗', '已绝育', '已植入芯片'],
  'Buddy是一个贪玩的小家伙，最喜欢长距离散步和挠肚皮。他在当地公园附近被发现时是一只流浪狗，但他对遇到的每一个人都表现出极大的热情和爱。他与其他狗狗相处非常融洽，对待孩子也特别温顺。',
  '{"name": "快乐爪印之家", "logo": "https://lh3.googleusercontent.com/aida-public/AB6AXuA3tQ1s4OJovRWGlS35ysWhEPMZU_sJLL5SSLfdL2pn_qiBBPVgMpmFxm1rz07pewMPYrEtTGaCkZdi3eevVTnQFhLMXNRqprX6AfAB2fIboCRWUiTVG6jRSH1CUDecT9SGdivGJqnO7sUf-QC9NbuG2idkS5TabeR4QHP-2mnrO7UJSB7afCEN5Qx7FFoTE3lh6BLoCOMWjpc2cGnswlogeq8sy4ypCijofdFaynK2FEz98cb4hu_97dBWSsrOW3PX692ckU1X8xD2", "note": "Buddy对正向奖励和零食反应非常好。他正在寻找一个生活方式活跃的家庭！"}',
  'orange'
),
(
  'luna',
  '露娜 (Luna)',
  'cat',
  '6个月',
  '1.2公里',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuB_ODTd-LRyG5ctLdKUVkz3nuSynESLkCwcgis1NQeP9J6afPpu04AW4AOnYcE_QZ4m0IGK9xuUe5Yv8QPUvvyNIPTUBDZCeloSB71IyQwU6G5lT-6Iz9FzGANFLaR7mlISFelKQ9ObhPf861bcCCr9Xxpp0P31CnEYmG-yCno7yXmbVQEIkxcYrDCxnRTeeXNOhLMuS_01SyHMyDtDP-0OucpBe9Qi70XrOj5pSlLmvnc9KS6TQgAk9d0m9fl3gchlvzpF_i6Y0XUC',
  NULL,
  NULL,
  NULL,
  '上海',
  'available',
  ARRAY['已接种疫苗'],
  '露娜是一只非常甜美的小猫。',
  '{"name": "上海宠物救助中心", "logo": "https://lh3.googleusercontent.com/aida-public/AB6AXuA3tQ1s4OJovRWGlS35ysWhEPMZU_sJLL5SSLfdL2pn_qiBBPVgMpmFxm1rz07pewMPYrEtTGaCkZdi3eevVTnQFhLMXNRqprX6AfAB2fIboCRWUiTVG6jRSH1CUDecT9SGdivGJqnO7sUf-QC9NbuG2idkS5TabeR4QHP-2mnrO7UJSB7afCEN5Qx7FFoTE3lh6BLoCOMWjpc2cGnswlogeq8sy4ypCijofdFaynK2FEz98cb4hu_97dBWSsrOW3PX692ckU1X8xD2"}',
  'green'
),
(
  'max',
  '马克思 (Max)',
  'rabbit',
  '3岁',
  '4.0公里',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCYLHmWmRUYjfEW7EdX7Krw1yCTvuBl9v_jpWamJ6ngqqSXUW4x27gcIvKUcCJQrbc_IEtySvgtgOdbCLny47AYPw9tgzlzN1j8HyNq4DvL6nqJseMofV8v289TewS0kuyEDoPNwLGKyIK4V_zo6R1-VPzyzTiX0pkWzczM6_eXgwsE3yWh9-On2stSvW6t6G8nvDWa8eDpW5KYlCjYo-IZQWdbD_ppI8Bochu6_8UksveVG8e8eqcJGJc0EpnqwYZeRF7eRDhCb52m',
  NULL,
  NULL,
  NULL,
  '上海',
  'available',
  ARRAY[]::text[],
  'Max 是一只安静的兔子。',
  '{"name": "小动物保护协会", "logo": "https://lh3.googleusercontent.com/aida-public/AB6AXuA3tQ1s4OJovRWGlS35ysWhEPMZU_sJLL5SSLfdL2pn_qiBBPVgMpmFxm1rz07pewMPYrEtTGaCkZdi3eevVTnQFhLMXNRqprX6AfAB2fIboCRWUiTVG6jRSH1CUDecT9SGdivGJqnO7sUf-QC9NbuG2idkS5TabeR4QHP-2mnrO7UJSB7afCEN5Qx7FFoTE3lh6BLoCOMWjpc2cGnswlogeq8sy4ypCijofdFaynK2FEz98cb4hu_97dBWSsrOW3PX692ckU1X8xD2"}',
  'green'
),
(
  'bella',
  '贝拉 (Bella)',
  'dog',
  '1岁',
  '0.8公里',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBRzzJe7xBoH8lLOFd17QpTPqs0mpFUq_EJ9WfRDqD0E1BYPuEzRiujAU15Dz19CCNx14eA5Ptp1IabaoYy27Upk7MqJGh_WCBZbpetWB44oZIFj57y0Hv5Mnrk65rubarcIOnzt8TudHQG6jVxJxRszojnRyAFX83Ui7YEg8ZuwbfHRUEEdEnUzSFfI6pQ0ge0TjHpLebe_D6fkZGbyYpFT0qrZHZ6gMTsNS29haZJIJC-fys5YgGhsgC9dC2mNHoUmkE_cCNfw_6Q',
  NULL,
  NULL,
  NULL,
  '上海',
  'available',
  ARRAY['已接种疫苗'],
  'Bella 充满活力！',
  '{"name": "爱心家园", "logo": "https://lh3.googleusercontent.com/aida-public/AB6AXuA3tQ1s4OJovRWGlS35ysWhEPMZU_sJLL5SSLfdL2pn_qiBBPVgMpmFxm1rz07pewMPYrEtTGaCkZdi3eevVTnQFhLMXNRqprX6AfAB2fIboCRWUiTVG6jRSH1CUDecT9SGdivGJqnO7sUf-QC9NbuG2idkS5TabeR4QHP-2mnrO7UJSB7afCEN5Qx7FFoTE3lh6BLoCOMWjpc2cGnswlogeq8sy4ypCijofdFaynK2FEz98cb4hu_97dBWSsrOW3PX692ckU1X8xD2"}',
  'green'
);
