import { Injectable, inject } from '@angular/core';
import { StorageService } from '../../storage/storage.service';
import { STORAGE_KEYS } from '../../constants/endpoints.const';

@Injectable({ providedIn: 'root' })
export class TokenManagerService {
  private storage = inject(StorageService);

  async saveTokens(accessToken: string, refreshToken: string): Promise<void> {
    await Promise.all([
      this.storage.save(STORAGE_KEYS.ACCESS_TOKEN, accessToken),
      this.storage.save(STORAGE_KEYS.REFRESH_TOKEN, refreshToken)
    ]);
  }

  async getAccessToken(): Promise<string | null> {
    return this.storage.load<string>(STORAGE_KEYS.ACCESS_TOKEN);
  }

  async getRefreshToken(): Promise<string | null> {
    return this.storage.load<string>(STORAGE_KEYS.REFRESH_TOKEN);
  }

  async clearTokens(): Promise<void> {
    await Promise.all([
      this.storage.delete(STORAGE_KEYS.ACCESS_TOKEN),
      this.storage.delete(STORAGE_KEYS.REFRESH_TOKEN)
    ]);
  }

  async hasValidToken(): Promise<boolean> {
    const token = await this.getAccessToken();
    return token !== null && token.length > 0;
  }
}
