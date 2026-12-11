import { isEscapeKey, showModal, hideModal } from './util.js';
import { validateForm, resetValidation } from './validation.js';
import { initScale, resetScale } from './scale.js';
import { initEffects, resetEffects } from './effects.js';
import { sendData } from './api.js';
import { showSuccessMessage, showErrorMessage } from './message.js';

const SubmitButtonText = {
  IDLE: 'Опубликовать',
  SENDING: 'Публикую...',
};

const formElement = document.querySelector('.img-upload__form');
const fileInputElement = document.querySelector('.img-upload__input');
const overlayElement = document.querySelector('.img-upload__overlay');
const cancelButtonElement = document.querySelector('.img-upload__cancel');
const hashtagsInputElement = document.querySelector('.text__hashtags');
const descriptionInputElement = document.querySelector('.text__description');
const submitButtonElement = document.querySelector('#upload-submit');

const blockSubmitButton = () => {
  submitButtonElement.disabled = true;
  submitButtonElement.textContent = SubmitButtonText.SENDING;
};

const unblockSubmitButton = () => {
  submitButtonElement.disabled = false;
  submitButtonElement.textContent = SubmitButtonText.IDLE;
};

const onTextFieldKeydown = (evt) => {
  if (isEscapeKey(evt)) {
    evt.stopPropagation();
  }
};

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
  descriptionInputElement.removeEventListener('keydown', onTextFieldKeydown);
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

const onSendSuccess = () => {
  closeForm();
  showSuccessMessage();
};

function onFormSubmit(evt) {
  evt.preventDefault();

  if (!validateForm()) {
    return;
  }

  blockSubmitButton();

  sendData(new FormData(formElement))
    .then(onSendSuccess)
    .catch(showErrorMessage)
    .finally(unblockSubmitButton);
}

const openForm = () => {
  showModal(overlayElement);
  initScale();
  initEffects();
  document.addEventListener('keydown', onDocumentKeydown);
  cancelButtonElement.addEventListener('click', onCancelButtonClick);
  formElement.addEventListener('submit', onFormSubmit);
  hashtagsInputElement.addEventListener('keydown', onTextFieldKeydown);
  descriptionInputElement.addEventListener('keydown', onTextFieldKeydown);
};

const onFileInputChange = () => {
  openForm();
};

fileInputElement.addEventListener('change', onFileInputChange);
