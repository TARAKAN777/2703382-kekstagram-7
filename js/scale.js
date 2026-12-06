const SCALE_STEP = 25;
const MIN_SCALE = 25;
const MAX_SCALE = 100;
const DEFAULT_SCALE = 100;
const SCALE_DIVIDER = 100;

const smallerButtonElement = document.querySelector('.scale__control--smaller');
const biggerButtonElement = document.querySelector('.scale__control--bigger');
const scaleValueElement = document.querySelector('.scale__control--value');
const previewImageElement = document.querySelector('.img-upload__preview img');

let currentScale = DEFAULT_SCALE;

const applyScale = (scale) => {
  currentScale = scale;
  scaleValueElement.value = `${scale}%`;
  previewImageElement.style.transform = `scale(${scale / SCALE_DIVIDER})`;
};

const onSmallerButtonClick = () => {
  applyScale(Math.max(currentScale - SCALE_STEP, MIN_SCALE));
};

const onBiggerButtonClick = () => {
  applyScale(Math.min(currentScale + SCALE_STEP, MAX_SCALE));
};

const initScale = () => {
  applyScale(DEFAULT_SCALE);
  smallerButtonElement.addEventListener('click', onSmallerButtonClick);
  biggerButtonElement.addEventListener('click', onBiggerButtonClick);
};

const resetScale = () => {
  smallerButtonElement.removeEventListener('click', onSmallerButtonClick);
  biggerButtonElement.removeEventListener('click', onBiggerButtonClick);
  applyScale(DEFAULT_SCALE);
};

export { initScale, resetScale };
