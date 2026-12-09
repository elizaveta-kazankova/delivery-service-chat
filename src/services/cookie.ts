import { configuration } from '@configurations';
import { destroyCookie, parseCookies, setCookie } from 'nookies';

export const defaultCookieOptions = { path: '/' };

type Key = keyof typeof configuration.cookies.keys;
type Data = Partial<Record<Key, string>>;

export class CookieService {
  public static set(data: Data, options: any = defaultCookieOptions): void {
    Object.entries(data)
      .forEach(([key, value]) => {
        setCookie(null, configuration.cookies.keys[key as Key], value, options);
      });
  }

  public static get(key: Key): string {
    return parseCookies()[configuration.cookies.keys[key as Key]];
  }

  public static destroy(keys: Array<Key>, options: any = defaultCookieOptions): void {
    for (const key of keys) {
      destroyCookie(null, configuration.cookies.keys[key as Key], options);
    }
  }
}
