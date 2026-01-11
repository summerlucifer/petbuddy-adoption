-- Create a table for pets
create table pets (
  id text primary key,
  name text not null,
  species text not null,
  age text,
  distance text,
  image text,
  breed text,
  gender text,
  weight text,
  location text,
  status text,
  tags text[], -- Array of strings
  description text,
  shelter jsonb, -- Storing shelter info as JSON
  "themeColor" text -- Quoted because camelCase
);

-- Enable RLS (Row Level Security) if needed, but for public read:
alter table pets enable row level security;

create policy "Public pets are viewable by everyone."
  on pets for select
  using ( true );
