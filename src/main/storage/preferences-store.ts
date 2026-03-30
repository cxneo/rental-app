type Preferences = Record<string, string | number | boolean>;

export class PreferencesStore {
  private readonly preferences = new Map<string, Preferences[keyof Preferences]>();

  load(): Preferences {
    return Object.fromEntries(this.preferences.entries()) as Preferences;
  }

  get<T extends Preferences[keyof Preferences]>(key: string, fallback: T): T {
    return (this.preferences.has(key) ? this.preferences.get(key) : fallback) as T;
  }

  set(key: string, value: Preferences[keyof Preferences]): void {
    this.preferences.set(key, value);
  }
}
