const PHOTOS_COUNT = 25;
const MIN_LIKES = 15;
const MAX_LIKES = 200;
const MAX_COMMENTS = 30;
const AVATARS_COUNT = 6;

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

const getRandomInteger = (a, b) => {
  const lower = Math.ceil(Math.min(a, b));
  const upper = Math.floor(Math.max(a, b));

  return Math.floor(Math.random() * (upper - lower + 1) + lower);
};

const getRandomArrayElement = (elements) => elements[getRandomInteger(0, elements.length - 1)];

const createIdGenerator = () => {
  let lastId = 0;

  return () => {
    lastId += 1;
    return lastId;
  };
};

const generateCommentId = createIdGenerator();

const createMessage = () => {
  const sentences = [getRandomArrayElement(MESSAGES)];

  if (getRandomInteger(0, 1) === 1) {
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
  avatar: `img/avatar-${getRandomInteger(1, AVATARS_COUNT)}.svg`,
  message: createMessage(),
  name: getRandomArrayElement(NAMES),
});

const createPhoto = (index) => ({
  id: index,
  url: `photos/${index}.jpg`,
  description: getRandomArrayElement(DESCRIPTIONS),
  likes: getRandomInteger(MIN_LIKES, MAX_LIKES),
  comments: Array.from({ length: getRandomInteger(0, MAX_COMMENTS) }, createComment),
});

const createPhotos = () => Array.from({ length: PHOTOS_COUNT }, (_, index) => createPhoto(index + 1));

export const photos = createPhotos();
