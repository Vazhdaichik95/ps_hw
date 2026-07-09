'use strict';

function getLocation() {
  return new Promise((resolve, reject) => {
    try {
      navigator.geolocation.getCurrentPosition((position) => {
        resolve(position.coords);
      })
    } catch(err) {
      reject(new Error(err));
    }
  })
};

getLocation()
  .then((position) => { document.getElementById('root').innerText = `${position.latitude} : ${position.longitude}`})
  .catch((err) => {alert(err.message)});
  