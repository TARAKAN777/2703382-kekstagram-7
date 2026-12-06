import { isEscapeKey, showModal, hideModal } from './util.js';
import { validateForm, resetValidation } from './validation.js';
import { initScale, resetScale } from './scale.js';
import { initEffects, resetEffects } from './effects.js';

const formElement = document.querySelector('.img-upload__form');
const fileInputElement = formElement.querySelector('.img-upload__input');
const overlayElement = formElement.querySelector('.img-upload__overlay');
const cancelButtonElement = formElement.querySelector('.img-upload__cancel');
const hashtagsInputElement = formElement.querySelector('.text__hashtags');
const descriptionElement = formElement.querySelector('.text__description');

function closeForm() {
  hideModal(overlayElement);
  formElement.reset();
  resetValidation();
  resetScale();
  resetEffects();

  document.removeEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.removeEventListener('click', onCancelButtonClick);
  formElement.removeEventListener('submit', onFormSubmit);
  hashtagsInputElement.removeEventListener('keydown', onTextFieldKeydown);
  descriptionElement.removeEventListener('keydown', onTextFieldKeydown);
}

function onDocumentKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.preventDefault();
    closeForm();
  }
}

function onCancelButtonClick() {
  closeForm();
}

function onFormSubmit(evt) {
  if (!validateForm()) {
    evt.preventDefault();
  }
}

function onTextFieldKeydown(evt) {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
  }
}

const openForm = () => {
  showModal(overlayElement);
  initScale();
  initEffects();

  document.addEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  formElement.addEventListener('submit', onFormSubmit);
  hashtagsInputElement.addEventListener('keydown', onTextFieldKeydown);
  descriptionElement.addEventListener('keydown', onTextFieldKeydown);
};

const onFileInputChange = () => {
  openForm();
};

fileInputElement.addEventListener('change', onFileInputChange);
