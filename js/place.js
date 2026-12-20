// Выбранное в пикере место (город из поиска или столица выбранной страны) —
// сессионное, общее для секции «Регионы» (пикер) и hero (карточка региона).
// Без DOM — тестируется как чистый шов.

let chosenPlace = null;

export function getChosenPlace() {
  return chosenPlace;
}

export function setChosenPlace(place) {
  chosenPlace = place ? { name: place.name, region: place.region } : null;
}
