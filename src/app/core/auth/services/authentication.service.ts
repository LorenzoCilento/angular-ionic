import { Injectable, inject, signal, computed } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { BaseHttpService } from '../../http/base-http.service';
import { TokenManagerService } from './token-manager.service';
import { StorageService } from '../../storage/storage.service';
import { API_ENDPOINTS, STORAGE_KEYS } from '../../constants/endpoints.const';
import { 
  LoginRequest, 
  LoginResponse, 
  RegistrationRequest
} from '../models/auth-response.model';
import { UserProfile } from '../models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthenticationService extends BaseHttpService {
  private tokenManager = inject(TokenManagerService);
  private secureStorage = inject(StorageService);

  private userSignal = signal<UserProfile | null>(null);
  private loadingSignal = signal(false);
  private initializedSignal = signal(false);

  readonly currentUser = this.userSignal.asReadonly();
  readonly isAuthenticated = computed(() => this.userSignal() !== null);
  readonly isLoading = this.loadingSignal.asReadonly();
  readonly isInitialized = this.initializedSignal.asReadonly();

  async initializeAuth(): Promise<void> {
    if (this.initializedSignal()) return;

    this.loadingSignal.set(true);
    
    try {
      const [hasToken, savedUser] = await Promise.all([
        this.tokenManager.hasValidToken(),
        this.secureStorage.load<UserProfile>(STORAGE_KEYS.USER_DATA)
      ]);

      if (hasToken && savedUser) {
        this.userSignal.set(savedUser);
      } else {
        await this.clearAuthData();
      }
    } catch (error) {
      console.error('Auth initialization failed:', error);
      await this.clearAuthData();
    } finally {
      this.loadingSignal.set(false);
      this.initializedSignal.set(true);
    }
  }

  async login(credentials: LoginRequest): Promise<UserProfile> {
    this.loadingSignal.set(true);
    
    try {
      const response = await firstValueFrom(
        this.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, credentials)
      );

      await this.saveAuthData(response);
      return response.user;
    } finally {
      this.loadingSignal.set(false);
    }
  }

  async register(data: RegistrationRequest): Promise<UserProfile> {
    this.loadingSignal.set(true);
    
    try {
      const response = await firstValueFrom(
        this.post<LoginResponse>(API_ENDPOINTS.AUTH.REGISTER, data)
      );

      await this.saveAuthData(response);
      return response.user;
    } finally {
      this.loadingSignal.set(false);
    }
  }

  async logout(): Promise<void> {
    this.loadingSignal.set(true);
    
    try {
      await firstValueFrom(
        this.post(API_ENDPOINTS.AUTH.LOGOUT, {})
      ).catch(() => {
        console.warn('Logout API call failed, clearing local data anyway');
      });
    } finally {
      await this.clearAuthData();
      this.loadingSignal.set(false);
    }
  }

  private async saveAuthData(response: LoginResponse): Promise<void> {
    await this.tokenManager.saveTokens(response.accessToken, response.refreshToken);
    await this.secureStorage.save(STORAGE_KEYS.USER_DATA, response.user);
    this.userSignal.set(response.user);
  }

  private async clearAuthData(): Promise<void> {
    this.userSignal.set(null);
    await this.tokenManager.clearTokens();
    await this.secureStorage.delete(STORAGE_KEYS.USER_DATA);
  }
}
