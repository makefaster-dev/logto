/**
 * Only polyfill the features this app (and its bundled workspace deps) uses that are missing in
 * the browserslist targets (see `build.target` in vite.config.ts; floor: Chrome 109, Safari 15.6,
 * Firefox 115). Importing all of `core-js/actual` put ~240KB of unused polyfills on the boot
 * critical path. Revisit this list when the code starts using newer built-ins.
 */
/* eslint-disable-next-line import/no-unassigned-import, unicorn/no-unnecessary-polyfills -- polyfill by design; `toSorted` is missing in part of the browserslist floor (e.g. Chrome 109) */
import 'core-js/actual/array/to-sorted';
import { createRoot } from 'react-dom/client';
import ReactModal from 'react-modal';

import App from './App';

const app = document.querySelector('#app');
const root = app && createRoot(app);
ReactModal.setAppElement('#app');
root?.render(<App />);
