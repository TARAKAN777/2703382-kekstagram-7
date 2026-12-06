import { createPhotos } from './data.js';
import { renderPictures } from './picture.js';
import { openBigPicture } from './big-picture.js';
import './form.js';

renderPictures(createPhotos(), openBigPicture);
