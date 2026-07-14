import messages from '@shared/config/i18n/messages/en.json';
import { formats, routing } from '@shared/config/i18n/request';

declare module 'next-intl' {
  interface AppConfig {
    Locale: (typeof routing.locales)[number];
    Messages: typeof messages;
    Formats: typeof formats;
  }
}
