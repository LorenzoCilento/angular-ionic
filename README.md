# 📱 Ionic Angular Mobile App

Applicazione mobile con architettura **Domain-Driven Design (DDD)**, autenticazione JWT e best practices Angular 19 + Ionic 8.

---

## 🏗️ Architettura

```
src/app/
├── core/                           # Core business logic (singleton services)
│   ├── auth/
│   │   ├── guards/                 # Route guards (auth, guest)
│   │   ├── interceptors/           # HTTP interceptors (auth, error)
│   │   ├── models/                 # Auth data models
│   │   └── services/               # Auth services (authentication, token-manager)
│   ├── constants/                  # App constants (endpoints, storage keys)
│   ├── http/                       # Base HTTP service
│   └── storage/                    # Secure storage service (Capacitor Preferences)
│
├── layouts/                        # Layout containers
│   ├── public-layout/              # Layout per pagine pubbliche (login, register)
│   └── tabs-layout/                # Layout con bottom tabs (home, profile, settings)
│
├── features/                       # Feature modules (lazy-loaded)
│   ├── auth/
│   │   ├── login/                  # Login page
│   │   └── register/               # Register page
│   ├── home/                       # Home page
│   ├── profile/                    # Profile page
│   └── settings/                   # Settings page
│
└── shared/                         # Shared components, directives, pipes
```

---

## ✨ Features

### Architettura
- ✅ **Domain-Driven Design (DDD)** - Separazione core/features/shared
- ✅ **Lazy Loading** - Ogni layout e feature caricato on-demand
- ✅ **Standalone Components** - No NgModules (Angular 19)
- ✅ **Signals API** - Reactive state management moderno

### Autenticazione
- ✅ **JWT Authentication** - Login/Register con token
- ✅ **Token Storage** - Capacitor Preferences (sicuro)
- ✅ **Auth Guards** - Protezione route autenticate
- ✅ **Guest Guards** - Redirect se già loggato
- ✅ **HTTP Interceptors** - Auto-inject token in richieste
- ✅ **Auto-logout** - Su 401 Unauthorized

### UI/UX
- ✅ **Ionic 8** - Ultima versione con standalone components
- ✅ **Bottom Tabs Navigation** - Home, Profile, Settings
- ✅ **Pull-to-Refresh** - Su home page
- ✅ **Toast Notifications** - Feedback utente
- ✅ **Form Validation** - Reactive forms con validatori
- ✅ **Loading States** - Spinner durante operazioni async

### Best Practices
- ✅ **TypeScript Strict Mode**
- ✅ **inject() Function** - Invece di constructor DI
- ✅ **Computed Signals** - Derived state
- ✅ **Error Handling** - Interceptor centralizzato
- ✅ **Environment Variables** - Dev/Prod configuration

---

## 🚀 Quick Start

### Prerequisiti
- Node.js 18+
- Ionic CLI: `npm install -g @ionic/cli`

### Installazione

```bash
cd /home/lorenzo/projects/test/angular-ionic

# Installa dipendenze
npm install

# Avvia in modalità development
ionic serve
```

L'app sarà disponibile su: **http://localhost:8100**

---

## 🔧 Configurazione API

Modifica l'URL del tuo API Gateway:

```typescript
// src/environments/environment.ts (Development)
export const environment = {
  production: false,
  apiUrl: 'http://localhost:5050'  // ← Il tuo API Gateway
};

// src/environments/environment.prod.ts (Production)
export const environment = {
  production: true,
  apiUrl: 'https://api.tuodominio.com'
};
```

### Endpoints Configurati

```typescript
// src/app/core/constants/endpoints.const.ts
API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/auth/login',
    REGISTER: '/api/auth/register',
    LOGOUT: '/api/auth/logout',
    REFRESH_TOKEN: '/api/auth/refresh',
    ME: '/api/auth/me'
  }
}
```

---

## 📱 Build & Deploy

### Android

```bash
# Aggiungi piattaforma Android
ionic capacitor add android

# Build e sincronizza
ionic build
ionic capacitor sync android

# Apri in Android Studio
ionic capacitor open android
```

### iOS

```bash
# Aggiungi piattaforma iOS
ionic capacitor add ios

# Build e sincronizza
ionic build
ionic capacitor sync ios

# Apri in Xcode
ionic capacitor open ios
```

### Web (PWA)

```bash
# Build production
ionic build --prod

# Output: www/ folder
```

---

## 🧪 Testing

```bash
# Unit tests
npm run test

# E2E tests
npm run e2e
```

---

## 📊 Routing & Navigation

### Public Routes (Guest Guard)
- `/auth/login` - Login page
- `/auth/register` - Register page

### Protected Routes (Auth Guard)
- `/tabs/home` - Home page
- `/tabs/profile` - Profile page
- `/tabs/settings` - Settings page

### Navigation Flow

```
App Start
   ↓
Inizializza Auth
   ↓
   ├─→ Token presente? → /tabs/home (Autenticato)
   └─→ No token? → /auth/login (Guest)

Login Success
   ↓
navigateRoot('/tabs/home')  ← Resetta stack

Logout
   ↓
navigateRoot('/auth/login')  ← Resetta stack
```

---

## 🎨 Theming

```scss
// src/theme/variables.scss
:root {
  --ion-color-primary: #3880ff;
  --ion-color-secondary: #3dc2ff;
  // ... personalizza colori
}

// Dark mode
@media (prefers-color-scheme: dark) {
  // ... override colori
}
```

---

## 📝 Usage Examples

### Login

```typescript
// features/auth/login/login.page.ts
const credentials = { email: 'user@example.com', password: '123456' };
await this.authService.login(credentials);
await this.navCtrl.navigateRoot('/tabs/home');
```

### Logout

```typescript
// features/settings/settings.page.ts
await this.authService.logout();
await this.navCtrl.navigateRoot('/auth/login');
```

### Accesso User Corrente

```typescript
// Qualsiasi component
currentUser = this.authService.currentUser;
isAuthenticated = this.authService.isAuthenticated;

// Nel template
@if (currentUser()) {
  <p>Ciao {{ currentUser()!.username }}</p>
}
```

---

## 🔒 Security

- ✅ Token salvati in Capacitor Preferences (sicuro)
- ✅ Auto-logout su 401
- ✅ HTTPS enforced in production
- ✅ No token in LocalStorage (vulnerabile a XSS)
- ✅ HttpOnly cookies support (opzionale lato server)

---

## 🛠️ Development Tips

### Hot Reload
```bash
ionic serve --lab  # Testa iOS/Android/Web side-by-side
```

### Debug su Device
```bash
# Android
ionic capacitor run android -l --external

# iOS
ionic capacitor run ios -l --external
```

### Inspect App
- **Chrome DevTools**: chrome://inspect
- **Safari DevTools**: Develop → Device

---

## 📚 Tech Stack

| Tecnologia | Versione | Utilizzo |
|------------|----------|----------|
| Angular | 19.x | Framework |
| Ionic | 8.x | UI Components |
| TypeScript | 5.x | Language |
| Capacitor | 6.x | Native APIs |
| RxJS | 7.x | Async operations |
| Signals | Angular 19 | State management |

---

## 🤝 Integrazione con Backend

L'app è configurata per integrarsi con:
- `/home/lorenzo/projects/test/api-gateway` (API Gateway YARP)
- `/home/lorenzo/projects/test/auth-service` (Auth Service .NET)

Assicurati che questi servizi siano running:

```bash
# Terminal 1: Auth Service
cd /home/lorenzo/projects/test/auth-service/AuthService
dotnet run

# Terminal 2: API Gateway
cd /home/lorenzo/projects/test/api-gateway/ApiGateway
dotnet run

# Terminal 3: Mobile App
cd /home/lorenzo/projects/test/angular-ionic
ionic serve
```

---

## 📄 License

MIT

---

## 🚧 TODO / Future Enhancements

- [ ] Refresh token logic
- [ ] Biometric authentication (FaceID/TouchID)
- [ ] Push notifications
- [ ] Offline mode
- [ ] Photo upload
- [ ] Internationalization (i18n)
- [ ] Unit tests coverage
- [ ] E2E tests
- [ ] CI/CD pipeline

---

## 📞 Support

Per domande o problemi, contatta il team di sviluppo.

**Happy Coding! 🚀**
