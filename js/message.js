import { isEscapeKey } from './util.js';

const DATA_ERROR_CLASS = 'data-error';
const DATA_ERROR_SHOW_TIME = 5000;
const SUCCESS_BUTTON_SELECTOR = '.success__button';
const ERROR_BUTTON_SELECTOR = '.error__button';
const CAPTURE_PHASE = true;

const successTemplateElement = document.querySelector('#success').content.querySelector('.success');
const errorTemplateElement = document.querySelector('#error').content.querySelector('.error');

const showMessage = (templateElement, buttonSelector) => {
  const messageElement = templateElement.cloneNode(true);
  const buttonElement = messageElement.querySelector(buttonSelector);

  function closeMessage() {
    messageElement.remove();
    window.removeEventListener('keydown', onWindowKeydown, CAPTURE_PHASE);
  }

  function onWindowKeydown(evt) {
    if (isEscapeKey(evt)) {
      evt.stopPropagation();
      closeMessage();
    }
  }

  const onMessageClick = (evt) => {
    if (evt.target === messageElement || evt.target === buttonElement) {
      closeMessage();
    }
  };

  messageElement.addEventListener('click', onMessageClick);
  window.addEventListener('keydown', onWindowKeydown, CAPTURE_PHASE);
  document.body.append(messageElement);
};

const showSuccessMessage = () => showMessage(successTemplateElement, SUCCESS_BUTTON_SELECTOR);

const showErrorMessage = () => showMessage(errorTemplateElement, ERROR_BUTTON_SELECTOR);

const showDataError = (text) => {
  const dataErrorElement = document.createElement('div');
  dataErrorElement.classList.add(DATA_ERROR_CLASS);
  dataErrorElement.textContent = text;
  document.body.append(dataErrorElement);

  setTimeout(() => dataErrorElement.remove(), DATA_ERROR_SHOW_TIME);
};

export { showSuccessMessage, showErrorMessage, showDataError };
