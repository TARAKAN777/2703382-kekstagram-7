import { checkStringLength } from './util.js';

const MAX_HASHTAGS_COUNT = 5;
const MAX_COMMENT_LENGTH = 140;
const HASHTAG_PATTERN = /^#[a-zа-яё0-9]{1,19}$/i;
const WHITESPACE_PATTERN = /\s+/;

const ValidatorPriority = {
  FORMAT: 3,
  COUNT: 2,
  UNIQUENESS: 1,
};

const ErrorMessage = {
  INVALID_HASHTAG: 'Хэш-тег начинается с #, состоит из букв и чисел, не длиннее 20 символов и не может быть одной решёткой',
  TOO_MANY_HASHTAGS: `Нельзя указать больше ${MAX_HASHTAGS_COUNT} хэш-тегов`,
  DUPLICATE_HASHTAGS: 'Хэш-теги не должны повторяться',
  TOO_LONG_COMMENT: `Комментарий не может быть длиннее ${MAX_COMMENT_LENGTH} символов`,
};

const PRISTINE_CONFIG = {
  classTo: 'img-upload__field-wrapper',
  errorClass: 'img-upload__field-wrapper--invalid',
  errorTextParent: 'img-upload__field-wrapper',
  errorTextTag: 'div',
  errorTextClass: 'img-upload__error',
};

const formElement = document.querySelector('.img-upload__form');
const hashtagsInputElement = formElement.querySelector('.text__hashtags');
const descriptionElement = formElement.querySelector('.text__description');

const pristine = new window.Pristine(formElement, PRISTINE_CONFIG);

const getHashtags = (value) => {
  const trimmedValue = value.trim();

  return trimmedValue ? trimmedValue.toLowerCase().split(WHITESPACE_PATTERN) : [];
};

const validateHashtagsFormat = (value) => getHashtags(value).every((hashtag) => HASHTAG_PATTERN.test(hashtag));

const validateHashtagsCount = (value) => getHashtags(value).length <= MAX_HASHTAGS_COUNT;

const validateHashtagsUniqueness = (value) => {
  const hashtags = getHashtags(value);

  return new Set(hashtags).size === hashtags.length;
};

const validateComment = (value) => checkStringLength(value, MAX_COMMENT_LENGTH);

pristine.addValidator(hashtagsInputElement, validateHashtagsFormat, ErrorMessage.INVALID_HASHTAG, ValidatorPriority.FORMAT, true);
pristine.addValidator(hashtagsInputElement, validateHashtagsCount, ErrorMessage.TOO_MANY_HASHTAGS, ValidatorPriority.COUNT, true);
pristine.addValidator(hashtagsInputElement, validateHashtagsUniqueness, ErrorMessage.DUPLICATE_HASHTAGS, ValidatorPriority.UNIQUENESS, true);
pristine.addValidator(descriptionElement, validateComment, ErrorMessage.TOO_LONG_COMMENT);

const validateForm = () => pristine.validate();

const resetValidation = () => pristine.reset();

export { validateForm, resetValidation };
