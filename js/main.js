import { getData } from './api.js';
import { renderPictures } from './picture.js';
import { openBigPicture } from './big-picture.js';
import { initFilters } from './filters.js';
import { showDataError } from './message.js';
import './form.js';

const renderPhotos = (photos) => renderPictures(photos, openBigPicture);

const onGetDataSuccess = (photos) => {
  renderPhotos(photos);
  initFilters(photos, renderPhotos);
};

const onGetDataError = (err) => showDataError(err.message);

getData()
  .then(onGetDataSuccess)
  .catch(onGetDataError);
