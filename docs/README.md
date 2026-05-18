# PokéExplorer

# Description
PokéExplorer is a web app that lets users search for any Pokémon by name, view their base stats as a chart, see their types and abilities, and save favorites to a personal list. All Pokémon data is fetched through PokeAPI.

# Target Browsers
Chrome
Microsoft Edge
Mobile browsers

# Developer Manual

# Audience
This document is for developers who will be taking over or extending this project to help you understand the system design.

# How to Install

Make sure Node.js v18+ and npm installed.

1. Clone the repository:

2. Install dependencies:

npm install

3. Create a env file in the root directory with the following keys:
```
SUPABASE_URL and SUPABASE_KEY
```
4. In your Supabase dashboard, open the SQL editor and run this to create the table:

create table favorites (
  id serial primary key,
  pokemon_name text not null,
  pokemon_id int not null,
  added_at timestamp default now()
);

# How to Run the Application

npm start

The app will be available at `http://localhost:3000`

# How to Run Tests
No automated tests are written for this project. To manually test:

Visit `http://localhost:3000` and confirm the carousel loads
Search "pikachu" on the Pokédex page and confirm stats appear
Click "Save to Favorites" and confirm the favorites table updates
Check the Supabase dashboard to confirm the row was inserted

# API Endpoints

# `GET /api/pokemon/:name`
Fetches Pokémon data from the external PokeAPI.

# `GET /api/favorites`
Returns all saved favorite Pokémon from the Supabase database, ordered newest first.

# `POST /api/favorites`
Saves a Pokémon to the favorites list in Supabase.

# Known Bugs
- Duplicate favorites are allowed the same Pokémon can be saved multiple times
- No way to delete a favorite from the UI yet 

# Future Plans
- Add a DELETE favorite endpoint and a remove button in the UI
- Add a type filter on the home page to browse Pokémon by type
- Add user accounts so favorites are tied to individual users
- Add Pokémon comparison feature (side-by-side stat charts)
- Add pagination to the favorites list
