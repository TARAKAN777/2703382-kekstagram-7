const HIDDEN_CLASS = 'hidden';
const MODAL_OPEN_CLASS = 'modal-open';
const RANDOM_BOOLEAN_THRESHOLD = 0.5;

const getRandomInteger = (a, b) => {
  const lower = Math.ceil(Math.min(a, b));
  const upper = Math.floor(Math.max(a, b));

  return Math.floor(Math.random() * (upper - lower + 1) + lower);
};

const getRandomBoolean = () => Math.random() < RANDOM_BOOLEAN_THRESHOLD;

const getRandomArrayElement = (elements) => elements[getRandomInteger(0, elements.length - 1)];

const createIdGenerator = () => {
  let lastId = 0;

  return () => {
    lastId += 1;
    return lastId;
  };
};

const isEscapeKey = (evt) => evt.key === 'Escape';

const checkStringLength = (string, maxLength) => string.length <= maxLength;

const showModal = (modalElement) => {
  modalElement.classList.remove(HIDDEN_CLASS);
  document.body.classList.add(MODAL_OPEN_CLASS);
};

const hideModal = (modalElement) => {
  modalElement.classList.add(HIDDEN_CLASS);
  document.body.classList.remove(MODAL_OPEN_CLASS);
};

export {
  HIDDEN_CLASS,
  getRandomInteger,
  getRandomBoolean,
  getRandomArrayElement,
  createIdGenerator,
  isEscapeKey,
  checkStringLength,
  showModal,
  hideModal
};
