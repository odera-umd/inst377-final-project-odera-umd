const express = require('express');
const bodyParser = require('body-parser');
const supabaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;
dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supabaseClient.createClient(supabaseUrl, supabaseKey);

// Serve home page
app.get('/', (req, res) => {
  res.sendFile('public/index.html', { root: __dirname });
});

// GET /api/pokemon/:name — fetches from PokeAPI (external provider)
app.get('/api/pokemon/:name', async (req, res) => {
  const name = req.params.name.toLowerCase();
  console.log('Fetching pokemon:', name);
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
    if (!response.ok) {
      res.statusCode = 404;
      return res.json({ error: 'Pokemon not found' });
    }
    const data = await response.json();
    const result = {
      id: data.id,
      name: data.name,
      height: data.height,
      weight: data.weight,
      types: data.types.map(t => t.type.name),
      sprite: data.sprites.front_default,
      stats: data.stats.map(s => ({ name: s.stat.name, value: s.base_stat })),
      abilities: data.abilities.map(a => a.ability.name)
    };
    res.json(result);
  } catch (err) {
    console.log('Error:', err);
    res.statusCode = 500;
    res.json({ error: 'Failed to fetch from PokeAPI' });
  }
});

// GET /api/favorites — reads from Supabase
app.get('/api/favorites', async (req, res) => {
  console.log('Getting favorites');
  const { data, error } = await supabase.from('favorites').select().order('added_at', { ascending: false });
  if (error) {
    res.statusCode = 500;
    return res.json({ error: error.message });
  }
  res.json(data);
});

// POST /api/favorites — writes to Supabase
app.post('/api/favorites', async (req, res) => {
  const { pokemon_name, pokemon_id } = req.body;
  console.log('Saving favorite:', pokemon_name);
  if (!pokemon_name || !pokemon_id) {
    res.statusCode = 400;
    return res.json({ error: 'pokemon_name and pokemon_id are required' });
  }
  const { data, error } = await supabase
    .from('favorites')
    .insert({ pokemon_name, pokemon_id })
    .select();
  if (error) {
    res.statusCode = 500;
    return res.json({ error: error.message });
  }
  res.json(data);
});

app.listen(port, () => {
  console.log(`App running on port: ${port}`);
});
