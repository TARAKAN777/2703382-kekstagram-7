import { HIDDEN_CLASS } from './util.js';

const DEFAULT_EFFECT = 'none';
const FRACTION_DIGITS = 1;

const effectNameToSettings = {
  chrome: { filter: 'grayscale', unit: '', min: 0, max: 1, step: 0.1 },
  sepia: { filter: 'sepia', unit: '', min: 0, max: 1, step: 0.1 },
  marvin: { filter: 'invert', unit: '%', min: 0, max: 100, step: 1 },
  phobos: { filter: 'blur', unit: 'px', min: 0, max: 3, step: 0.1 },
  heat: { filter: 'brightness', unit: '', min: 1, max: 3, step: 0.1 },
};

const SLIDER_OPTIONS = {
  range: { min: 0, max: 1 },
  start: 1,
  step: 0.1,
  connect: 'lower',
  format: {
    to: (value) => String(Number(value.toFixed(FRACTION_DIGITS))),
    from: (value) => parseFloat(value),
  },
};

const effectLevelElement = document.querySelector('.img-upload__effect-level');
const sliderElement = effectLevelElement.querySelector('.effect-level__slider');
const levelValueElement = effectLevelElement.querySelector('.effect-level__value');
const effectsListElement = document.querySelector('.effects__list');
const previewImageElement = document.querySelector('.img-upload__preview img');

let currentEffect = DEFAULT_EFFECT;

const updateEffectLevel = () => {
  const { filter, unit } = effectNameToSettings[currentEffect];
  const level = sliderElement.noUiSlider.get();

  levelValueElement.value = level;
  previewImageElement.style.filter = `${filter}(${level}${unit})`;
};

const applyEffect = (effectName) => {
  currentEffect = effectName;

  if (effectName === DEFAULT_EFFECT) {
    effectLevelElement.classList.add(HIDDEN_CLASS);
    previewImageElement.style.filter = '';
    levelValueElement.value = '';
    return;
  }

  const { min, max, step } = effectNameToSettings[effectName];

  effectLevelElement.classList.remove(HIDDEN_CLASS);
  sliderElement.noUiSlider.updateOptions({ range: { min, max }, start: max, step });
  updateEffectLevel();
};

const onSliderSlide = () => {
  updateEffectLevel();
};

const onEffectsListChange = (evt) => {
  applyEffect(evt.target.value);
};

const initEffects = () => {
  window.noUiSlider.create(sliderElement, SLIDER_OPTIONS);
  sliderElement.noUiSlider.on('slide', onSliderSlide);
  effectsListElement.addEventListener('change', onEffectsListChange);
  applyEffect(DEFAULT_EFFECT);
};

const resetEffects = () => {
  sliderElement.noUiSlider.destroy();
  effectsListElement.removeEventListener('change', onEffectsListChange);
  applyEffect(DEFAULT_EFFECT);
};

export { initEffects, resetEffects };
