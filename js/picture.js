const PICTURE_SELECTOR = '.picture';

const picturesContainerElement = document.querySelector('.pictures');
const pictureTemplateElement = document.querySelector('#picture').content.querySelector(PICTURE_SELECTOR);

const createPictureElement = (photo, callback) => {
  const { url, description, likes, comments } = photo;
  const pictureElement = pictureTemplateElement.cloneNode(true);
  const imageElement = pictureElement.querySelector('.picture__img');

  imageElement.src = url;
  imageElement.alt = description;
  pictureElement.querySelector('.picture__likes').textContent = likes;
  pictureElement.querySelector('.picture__comments').textContent = comments.length;

  const onPictureClick = (evt) => {
    evt.preventDefault();
    callback(photo);
  };

  pictureElement.addEventListener('click', onPictureClick);

  return pictureElement;
};

const clearPictures = () => {
  picturesContainerElement
    .querySelectorAll(PICTURE_SELECTOR)
    .forEach((pictureElement) => pictureElement.remove());
};

const renderPictures = (photos, callback) => {
  clearPictures();

  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.append(createPictureElement(photo, callback));
  });

  picturesContainerElement.append(fragment);
};

export { renderPictures };
