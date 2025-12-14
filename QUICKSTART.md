# 🚀 Quick Start Guide

## Setup Rapido

### 1. Installa Dipendenze
```bash
cd /home/lorenzo/projects/test/angular-ionic
npm install
```

### 2. Configura API Gateway URL

Apri [`src/environments/environment.ts`](src/environments/environment.ts):
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5050'  // ← URL del tuo API Gateway
};
```

### 3. Avvia l'Applicazione
```bash
ionic serve
```

Apri: **http://localhost:8100**

---

## 📱 Test Login/Register

### Opzione A: Mock Mode (senza backend)
Commenta temporaneamente le chiamate HTTP per testare l'UI:

```typescript
// src/app/core/auth/services/authentication.service.ts
async login(credentials: LoginRequest): Promise<UserProfile> {
  // Commenta la chiamata HTTP e usa mock data
  const mockResponse: LoginResponse = {
    accessToken: 'mock-token',
    refreshToken: 'mock-refresh',
    expiresIn: 3600,
    user: {
      id: '1',
      email: credentials.email,
      username: 'TestUser'
    }
  };
  
  await this.saveAuthData(mockResponse);
  return mockResponse.user;
}
```

### Opzione B: Con Backend Reale

#### Avvia i servizi backend:

**Terminal 1 - Auth Service:**
```bash
cd /home/lorenzo/projects/test/auth-service/AuthService
dotnet run
```

**Terminal 2 - API Gateway:**
```bash
cd /home/lorenzo/projects/test/api-gateway/ApiGateway
dotnet run
```

**Terminal 3 - Mobile App:**
```bash
cd /home/lorenzo/projects/test/angular-ionic
ionic serve
```

---

## 🎯 Test Flow

1. **Apri** http://localhost:8100
2. **Landing**: Verrai reindirizzato a `/auth/login` (non autenticato)
3. **Registrati**: Click su "Registrati"
   - Email: `test@example.com`
   - Username: `testuser`
   - Password: `password123`
4. **Dopo registrazione**: Redirect automatico a `/tabs/home`
5. **Naviga**: Usa bottom tabs (Home, Profilo, Impostazioni)
6. **Logout**: Vai su Impostazioni → Logout
7. **Login**: Usa le credenziali create

---

## 🔍 Verifica Funzionalità

### ✅ Guards Funzionanti
- Prova ad accedere a `/tabs/home` senza login → Redirect a `/auth/login`
- Prova ad accedere a `/auth/login` già loggato → Redirect a `/tabs/home`

### ✅ Token Storage
Apri Chrome DevTools → Application → IndexedDB → `_cap_` → Verifica token salvato

### ✅ HTTP Interceptor
Apri Network tab → Fai una richiesta autenticata → Vedi `Authorization: Bearer ...`

### ✅ Navigation Stack
- Login → Home → Profile → Back button → Torna a Home (non Login)

---

## 📱 Build per Mobile

### Android
```bash
ionic capacitor add android
ionic build
ionic capacitor sync android
ionic capacitor open android
```

### iOS
```bash
ionic capacitor add ios
ionic build
ionic capacitor sync ios
ionic capacitor open ios
```

---

## 🐛 Troubleshooting

### Errore: Cannot find module '@capacitor/preferences'
```bash
npm install @capacitor/preferences
```

### Errore: CORS
Configura il tuo API Gateway per accettare richieste da `http://localhost:8100`:

```csharp
// API Gateway appsettings.json
"Cors": {
  "AllowedOrigins": [
    "http://localhost:4200",
    "http://localhost:8100"  // ← Aggiungi questo
  ]
}
```

### Hot Reload non funziona
```bash
ionic serve --host=0.0.0.0 --port=8100
```

---

## 📚 Architettura Veloce

```
Login → AuthenticationService.login()
  ↓
TokenManager.saveTokens() → Capacitor Preferences
  ↓
SecureStorageService.save() → Encrypted storage
  ↓
authGuard → Verifica token → Consenti accesso tabs
  ↓
HTTP Request → authInterceptor → Aggiunge Bearer token
```

---

## 🎨 Customizzazione Rapida

### Cambia colori
```scss
// src/theme/variables.scss
:root {
  --ion-color-primary: #3880ff;  // ← Cambia qui
  --ion-color-secondary: #3dc2ff;
}
```

### Cambia logo login
Sostituisci l'icona in `login.page.html`:
```html
<ion-icon name="log-in-outline"></ion-icon>
<!-- Cambia con la tua icona -->
```

---

## ✨ Next Steps

1. [ ] Implementa Refresh Token logic
2. [ ] Aggiungi Biometric Auth (TouchID/FaceID)
3. [ ] Aggiungi Push Notifications
4. [ ] Implementa Offline mode
5. [ ] Aggiungi foto profilo upload
6. [ ] Implementa i18n (multilingua)

---

**Enjoy coding! 🚀**
