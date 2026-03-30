"use strict";
const electron = require("electron");
const rentalDesktopApi = {};
electron.contextBridge.exposeInMainWorld("rentalDesktopApi", rentalDesktopApi);
