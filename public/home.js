// Load random pokemon images for the swiper carousel
async function loadCarousel() {
  const names = ['pikachu', 'charizard', 'bulbasaur', 'squirtle', 'mewtwo', 'snorlax', 'gengar', 'eevee'];
  const wrapper = document.getElementById('swiper-wrapper');
  wrapper.innerHTML = '';

  for (var i = 0; i < names.length; i++) {
    try {
      const res = await fetch('/api/pokemon/' + names[i]);
      const data = await res.json();
      if (data.sprite) {
        var slide = document.createElement('div');
        slide.className = 'swiper-slide';
        slide.style.background = '#1e3a8a';
        slide.style.flexDirection = 'column';
        slide.style.gap = '8px';
        slide.innerHTML = '<img src="' + data.sprite + '" style="width:120px;height:120px;image-rendering:pixelated" /><p style="color:white;text-transform:capitalize;font-size:14px">' + data.name + '</p>';
        wrapper.appendChild(slide);
      }
    } catch (e) {
      console.log('Error loading', names[i]);
    }
  }

  new Swiper('#home-swiper', {
    loop: true,
    autoplay: { delay: 2500, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' }
  });
}

// Load favorites from backend 
async function loadFavorites() {
  try {
    const res = await fetch('/api/favorites');
    const data = await res.json();
    var container = document.getElementById('favorites-list');

    if (!data.length) {
      container.innerHTML = '<p style="font-size:13px;color:#888">No favorites saved yet. Go search some Pokémon!</p>';
      return;
    }

    var html = '<table><thead><tr><th>#</th><th>Name</th><th>Saved At</th></tr></thead><tbody>';
    data.slice(0, 5).forEach(function(fav) {
      var date = new Date(fav.added_at).toLocaleDateString();
      html += '<tr><td>' + fav.pokemon_id + '</td><td style="text-transform:capitalize">' + fav.pokemon_name + '</td><td>' + date + '</td></tr>';
    });
    html += '</tbody></table>';
    container.innerHTML = html;
  } catch (e) {
    document.getElementById('favorites-list').innerHTML = '<p style="color:red;font-size:13px">Failed to load favorites.</p>';
  }
}

window.onload = function() {
  loadCarousel();
  loadFavorites();
};
