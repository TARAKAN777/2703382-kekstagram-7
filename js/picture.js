const picturesContainer = document.querySelector('.pictures');
const pictureTemplate = document.querySelector('#picture').content.querySelector('.picture');

const createPicture = (photo, onPictureClick) => {
  const { url, description, likes, comments } = photo;
  const picture = pictureTemplate.cloneNode(true);
  const image = picture.querySelector('.picture__img');

  image.src = url;
  image.alt = description;
  picture.querySelector('.picture__likes').textContent = likes;
  picture.querySelector('.picture__comments').textContent = comments.length;

  picture.addEventListener('click', (evt) => {
    evt.preventDefault();
    onPictureClick(photo);
  });

  return picture;
};

const renderPictures = (photos, onPictureClick) => {
  const fragment = document.createDocumentFragment();

  photos.forEach((photo) => {
    fragment.append(createPicture(photo, onPictureClick));
  });

  picturesContainer.append(fragment);
};

export { renderPictures };
