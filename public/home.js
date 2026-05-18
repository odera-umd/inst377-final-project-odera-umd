// this function loads pokemon into the swiper carousel on the home page
async function loadCarousel() {

  // pokemon names for the slider
  let pokemonList = [
    'pikachu',
    'charizard',
    'bulbasaur',
    'squirtle',
    'mewtwo',
    'snorlax',
    'gengar',
    'eevee'
  ];

  let wrapper = document.getElementById('swiper-wrapper');
  // clear old slides
  wrapper.innerHTML = '';

  // loop through pokemon names
  for (let i = 0; i < pokemonList.length; i++) {
    try {
      // get pokemon data from api
      let response = await fetch('/api/pokemon/' + pokemonList[i]);
      let pokemonData = await response.json();

      // only add if sprite exists
      if (pokemonData.sprite) {

        // create swiper slide
        let slide = document.createElement('div');

        slide.className = 'swiper-slide';

        // add styles
        slide.style.background = '#1e3a8a';
        slide.style.flexDirection = 'column';
        slide.style.gap = '8px';

        // add pokemon image + name
        slide.innerHTML =
          '<img src="' + pokemonData.sprite + '" style="width:120px;height:120px;image-rendering:pixelated" />' +
          '<p style="color:white;text-transform:capitalize;font-size:14px">' +
          pokemonData.name +
          '</p>';
        // add slide to wrapper
        wrapper.appendChild(slide);
      }
    } catch (error) {
      console.log('Could not load pokemon:', pokemonList[i]);
    }
  }

  // create swiper
  new Swiper('#home-swiper', {
    loop: true,
    autoplay: {
      delay: 2500,
      disableOnInteraction: false
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev'
    }
  });
}


// this function loads favorite pokemon from the database
async function loadFavorites() {

  try {
    // fetch favorites from backend
    let response = await fetch('/api/favorites');

    // convert to json
    let favorites = await response.json();

    // container where favorites will go
    let container = document.getElementById('favorites-list');

    // if there are no favorites
    if (favorites.length === 0) {

      container.innerHTML =
        '<p style="font-size:13px;color:#888">No favorites saved yet. Go search some Pokémon!</p>';
      return;
    }
    // start table html
    let tableHTML =
      '<table>' +
      '<thead>' +
      '<tr>' +
      '<th>#</th>' +
      '<th>Name</th>' +
      '<th>Saved At</th>' +
      '</tr>' +
      '</thead>' +
      '<tbody>';

    // loop through first 5 favorites
    favorites.slice(0, 5).forEach(function(favorite) {

      // format date
      let date = new Date(favorite.added_at).toLocaleDateString();

      // add row
      tableHTML +=
        '<tr>' +
        '<td>' + favorite.pokemon_id + '</td>' +
        '<td style="text-transform:capitalize">' + favorite.pokemon_name + '</td>' +
        '<td>' + date + '</td>' +
        '</tr>';
    });
    // close table
    tableHTML += '</tbody></table>';
    // put table on page
    container.innerHTML = tableHTML;
  } catch (error) {
    // error message
    document.getElementById('favorites-list').innerHTML =
      '<p style="color:red;font-size:13px">Failed to load favorites.</p>';
  }
}

// run functions when page loads
window.onload = function () {
  loadCarousel();
  loadFavorites();
};