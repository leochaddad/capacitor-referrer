import { WebPlugin } from '@capacitor/core';

import type { CapacitorReferrerPlugin, ReferrerDetails } from './definitions';

export class CapacitorReferrerWeb
  extends WebPlugin
  implements CapacitorReferrerPlugin
{
  async getReferrerDetails(): Promise<ReferrerDetails> {
    throw this.unavailable('Install Referrer is only available on Android.');
  }
}
