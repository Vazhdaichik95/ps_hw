'use strict';

function getLocation() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation не поддерживается браузером'));
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve(position.coords);
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );
  });
}

getLocation()
  .then((position) => {
    document.getElementById('root').innerText =
      `${position.latitude} : ${position.longitude}`;
  })
  .catch((err) => {
    alert(err.message);
  });
  