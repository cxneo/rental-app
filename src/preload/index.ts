import { contextBridge } from 'electron';

import rentalDesktopApi from './api/rental-desktop-api';

// Security note: only expose the smallest possible API surface to the renderer.
// Security note: never expose raw ipcRenderer, Node.js modules, or mutable internals here.
contextBridge.exposeInMainWorld('rentalDesktopApi', rentalDesktopApi);
