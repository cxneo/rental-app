import log from 'electron-log';

export const logger = log;

export function logInfo(message: string, ...meta: unknown[]): void {
  logger.info(message, ...meta);
}

export function logError(message: string, ...meta: unknown[]): void {
  logger.error(message, ...meta);
}

export function logWarn(message: string, ...meta: unknown[]): void {
  logger.warn(message, ...meta);
}

export function logDebug(message: string, ...meta: unknown[]): void {
  logger.debug(message, ...meta);
}
