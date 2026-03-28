/**
 * Environment helper utility.
 */
export class EnvHelper {
  /**
   * Gets an environment variable.
   * @param key The key of the environment variable.
   * @returns The value of the environment variable or empty string.
   */
  static getEnvVar(key: string): string {
    return process.env[key] || '';
  }

  /**
   * Gets the base URL from environment.
   * @returns The base URL.
   */
  static getBaseUrl(): string {
    return this.getEnvVar('BASE_URL') || 'http://localhost:3000';
  }

  /**
   * Gets the test username from environment.
   * @returns The username.
   */
  static getUsername(): string {
    return this.getEnvVar('SAUCE_USERNAME');
  }

  /**
   * Gets the test password from environment.
   * @returns The password.
   */
  static getPassword(): string {
    return this.getEnvVar('SAUCE_PASSWORD');
  }

  /**
   * Checks whether the test runs in CI mode.
   * @returns The CI flag value.
   */
  static isCI(): boolean {
    return this.getEnvVar('CI') === 'true';
  }
}