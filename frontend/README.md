# Clinic Management Frontend

A React and Vite interface for managing clinic offices.

## Features

- View all available offices
- Search offices by name or number
- Add an office
- Delete an office

## Development

```bash
npm install
npm run dev
```

The frontend expects the Spring Boot API at `http://localhost:1014/api/offices` by default.

To use another API URL, create a `.env.local` file:

```text
VITE_OFFICES_API=http://localhost:1014/api/offices
```

## Checks

```bash
npm run lint
npm run build
```
