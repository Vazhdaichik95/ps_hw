'use strict';

fetch('https://pokeapi.co/api/v2/pokemon/ditto')
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    return response.json();
  })
  .then((data) => {
    const url2 = data.abilities[0].ability.url;
    return fetch(url2);
  })
  .then((response) => {
    if (!response.ok) throw new Error(`HTTP error ${response.status}`);
    return response.json();
  })
  .then((data) => {
    const effectInEnglish = data.effect_entries.find(
      (effect) => effect.language.name === 'en'
    );
    console.log(effectInEnglish.effect);
  })
  .catch((err) => {
    console.error('Error:', err);
  });
