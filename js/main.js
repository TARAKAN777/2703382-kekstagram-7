import { getData } from './api.js';
import { renderPictures } from './picture.js';
import { openBigPicture } from './big-picture.js';
import { showDataError } from './message.js';
import './form.js';

const onGetDataSuccess = (photos) => renderPictures(photos, openBigPicture);

const onGetDataError = (err) => showDataError(err.message);

getData()
  .then(onGetDataSuccess)
  .catch(onGetDataError);
