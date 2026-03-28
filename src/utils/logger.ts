/**
 * Logger utility for test automation.
 */
export class Logger {
  /**
   * Logs an info message.
   * @param message The message to log.
   */
  static info(message: string): void {
    console.log(`[INFO] ${message}`);
  }

  /**
   * Logs an error message.
   * @param message The message to log.
   */
  static error(message: string): void {
    console.error(`[ERROR] ${message}`);
  }
}