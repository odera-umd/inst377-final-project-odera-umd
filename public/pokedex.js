var currentPokemon = null;
var statChart = null;

// Fetch #2 — GET /api/pokemon/:name (external PokeAPI via backend)
async function searchPokemon() {
  var name = document.getElementById('search-input').value.trim().toLowerCase();
  if (!name) return;

  document.getElementById('error-msg').textContent = '';
  document.getElementById('pokemon-result').style.display = 'none';
  document.getElementById('save-msg').textContent = '';

  try {
    var res = await fetch('/api/pokemon/' + name);
    var data = await res.json();

    if (data.error) {
      document.getElementById('error-msg').textContent = 'Pokémon not found. Check the name and try again.';
      return;
    }

    currentPokemon = data;

    document.getElementById('poke-sprite').src = data.sprite || '';
    document.getElementById('poke-name').textContent = '#' + data.id + ' ' + data.name.charAt(0).toUpperCase() + data.name.slice(1);
    document.getElementById('poke-meta').textContent = 'Height: ' + data.height + ' | Weight: ' + data.weight + ' | Abilities: ' + data.abilities.join(', ');

    var typesHtml = '';
    data.types.forEach(function(t) {
      typesHtml += '<span class="type-badge">' + t + '</span>';
    });
    document.getElementById('poke-types').innerHTML = typesHtml;

    buildChart(data.stats);
    document.getElementById('pokemon-result').style.display = 'block';

  } catch (e) {
    document.getElementById('error-msg').textContent = 'Error fetching Pokémon data.';
  }
}

function buildChart(stats) {
  var labels = stats.map(function(s) { return s.name; });
  var values = stats.map(function(s) { return s.value; });

  if (statChart) statChart.destroy();

  var ctx = document.getElementById('stat-chart').getContext('2d');
  statChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: labels,
      datasets: [{
        label: 'Base Stats',
        data: values,
        backgroundColor: '#1a56db',
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { display: false } },
      scales: { y: { beginAtZero: true, max: 255 } }
    }
  });
}

// Fetch #3 — POST /api/favorites (write to Supabase)
async function saveFavorite() {
  if (!currentPokemon) return;
  document.getElementById('save-msg').textContent = 'Saving...';

  try {
    var res = await fetch('/api/favorites', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        pokemon_name: currentPokemon.name,
        pokemon_id: currentPokemon.id
      })
    });
    var data = await res.json();
    if (data.error) {
      document.getElementById('save-msg').textContent = 'Error: ' + data.error;
      document.getElementById('save-msg').style.color = 'red';
    } else {
      document.getElementById('save-msg').textContent = currentPokemon.name + ' saved to favorites!';
      document.getElementById('save-msg').style.color = 'green';
      loadFavorites();
    }
  } catch (e) {
    document.getElementById('save-msg').textContent = 'Failed to save.';
  }
}

// Load favorites (uses same GET /api/favorites endpoint)
async function loadFavorites() {
  try {
    var res = await fetch('/api/favorites');
    var data = await res.json();
    var container = document.getElementById('favorites-container');

    if (!data.length) {
      container.innerHTML = '<p style="font-size:13px;color:#888">No favorites saved yet.</p>';
      return;
    }

    var html = '<table><thead><tr><th>#</th><th>Name</th><th>Saved At</th></tr></thead><tbody>';
    data.forEach(function(fav) {
      var date = new Date(fav.added_at).toLocaleDateString();
      html += '<tr><td>' + fav.pokemon_id + '</td><td style="text-transform:capitalize">' + fav.pokemon_name + '</td><td>' + date + '</td></tr>';
    });
    html += '</tbody></table>';
    container.innerHTML = html;
  } catch (e) {
    document.getElementById('favorites-container').innerHTML = '<p style="color:red;font-size:13px">Failed to load favorites.</p>';
  }
}

document.getElementById('search-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') searchPokemon();
});

window.onload = loadFavorites;
