import { getRandomInteger, getRandomBoolean, getRandomArrayElement, createIdGenerator } from './util.js';

const PHOTOS_COUNT = 25;
const FIRST_PHOTO_ID = 1;
const MIN_LIKES = 15;
const MAX_LIKES = 200;
const MIN_COMMENTS = 0;
const MAX_COMMENTS = 30;
const MIN_AVATAR_NUMBER = 1;
const MAX_AVATAR_NUMBER = 6;

const DESCRIPTIONS = [
  'Отличный день на побережье',
  'Тестим новую камеру',
  'Закат, который невозможно забыть',
  'Мой завтрак сегодня утром',
  'Прогулка по старому городу',
  'Лучший отпуск в моей жизни',
  'Случайный кадр, который удался',
  'Вид из окна нашего номера',
];

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!',
];

const NAMES = [
  'Артём',
  'Мария',
  'Иван',
  'Екатерина',
  'Дмитрий',
  'Ольга',
  'Сергей',
  'Анна',
];

const generateCommentId = createIdGenerator();

const createMessage = () => {
  const sentences = [getRandomArrayElement(MESSAGES)];

  if (getRandomBoolean()) {
    let secondSentence = getRandomArrayElement(MESSAGES);

    while (secondSentence === sentences[0]) {
      secondSentence = getRandomArrayElement(MESSAGES);
    }

    sentences.push(secondSentence);
  }

  return sentences.join(' ');
};

const createComment = () => ({
  id: generateCommentId(),
  avatar: `img/avatar-${getRandomInteger(MIN_AVATAR_NUMBER, MAX_AVATAR_NUMBER)}.svg`,
  message: createMessage(),
  name: getRandomArrayElement(NAMES),
});

const createPhoto = (id) => ({
  id,
  url: `photos/${id}.jpg`,
  description: getRandomArrayElement(DESCRIPTIONS),
  likes: getRandomInteger(MIN_LIKES, MAX_LIKES),
  comments: Array.from({ length: getRandomInteger(MIN_COMMENTS, MAX_COMMENTS) }, createComment),
});

const createPhotos = () => Array.from({ length: PHOTOS_COUNT }, (_, index) => createPhoto(index + FIRST_PHOTO_ID));

export { createPhotos };
