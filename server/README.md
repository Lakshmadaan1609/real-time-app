Setup
1. Create a .env file in this folder with:

```
PORT=3000
AUTH_USERNAME=admin
AUTH_PASSWORD=changeme
```

2. Install deps and run dev server:

```
npm install
npm run dev
```

Login endpoint
- POST /auth/login
  - body: { "username": string, "password": string }
  - reads AUTH_PASSWORD from process.env
  - responds: { accessToken: string, user: { id: number, username: string } }

