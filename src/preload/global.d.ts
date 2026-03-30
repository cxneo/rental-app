import type { RentalDesktopApi } from './api/rental-desktop-api';

declare global {
  interface Window {
    rentalDesktopApi: RentalDesktopApi;
  }
}

export {};
