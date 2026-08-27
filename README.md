# ChatGPT Clone
 
Clon funcional de ChatGPT desarrollado como proyecto final del Módulo 5 del bootcamp de DEVF. Integra un frontend en React con un backend en Express y un modelo de IA local mediante Ollama.
 
---
 
## 🚀 Tecnologías
 
### Frontend
- [React](https://react.dev/) — biblioteca de UI
- [Vite](https://vitejs.dev/) — herramienta de build
- [Tailwind CSS](https://tailwindcss.com/) — estilos
- [React Hook Form](https://react-hook-form.com/) — manejo de formularios
- [Zod](https://zod.dev/) — validación de esquemas
- [Lucide React](https://lucide.dev/) — íconos
### Backend
- [Node.js](https://nodejs.org/) — entorno de ejecución
- [Express](https://expressjs.com/) — framework de servidor
- [Axios](https://axios-http.com/) — cliente HTTP
- [LowDB](https://github.com/typicode/lowdb) — base de datos local en JSON
- [MongoDB](https://www.mongodb.com/) — base de datos en la nube
- [dotenv](https://github.com/motdotla/dotenv) — variables de entorno
### IA
- [Ollama](https://ollama.com/) — gestor de modelos de IA locales
- [DeepSeek R1 1.5b](https://ollama.com/library/deepseek-r1) — modelo de lenguaje
---
 
## 📋 Requisitos previos
 
- [Node.js](https://nodejs.org/) v18 o superior
- [Ollama](https://ollama.com/download) instalado
- Cuenta en [MongoDB Atlas](https://www.mongodb.com/atlas) (para la parte 8)
---
 
## ⚙️ Instalación
 
### 1. Clonar el repositorio
 
```bash
git clone https://github.com/jedesvaz/ChatGPT-Clone.git
cd ChatGPT-Clone
```
 
### 2. Instalar dependencias del frontend
 
```bash
npm install
```
 
### 3. Instalar dependencias del backend
 
```bash
cd express
npm install
```
 
### 4. Descargar el modelo de IA
 
```bash
ollama pull deepseek-r1:1.5b
```
 
### 5. Configurar variables de entorno
 
Crea un archivo `.env` dentro de la carpeta `express/`:
 
```
MONGODB_URI="tu_uri_de_mongodb"
DB_NAME='chatdb'
```
 
---
 
## ▶️ Cómo correr el proyecto
 
### Frontend
 
```bash
npm run dev
```
 
La app estará disponible en `http://localhost:5173`
 
### Backend
 
```bash
cd express
node server.js
```
 
El servidor estará disponible en `http://localhost:8080`
 
### Modelo de IA
 
```bash
ollama run deepseek-r1:1.5b
```
 
---
 
## 🌿 Estructura de ramas
 
| Rama | Contenido |
|---|---|
| `main` | Configuración inicial con Vite |
| `parte-1` | Tailwind CSS + React Hook Form |
| `parte-2` | Validación con Zod + componente History |
| `parte-3` | Integración con Ollama + useContext + useReducer |
| `parte-4` | Servidor Express básico |
| `parte-5` | Endpoint POST en Express |
| `parte-6` | Endpoint `/api/ask` que consume Ollama |
| `parte-7` | CRUD con LowDB |
| `parte-8` | Integración con MongoDB |
 
---
 
## 📁 Estructura del proyecto
 
```
ChatGPT-Clone/
├── src/
│   ├── api/
│   │   └── useOllamaHook.jsx    # Custom hook para consumir Ollama
│   ├── assets/
│   │   └── new-chat-icon.jsx    # Ícono SVG
│   ├── context/
│   │   └── global-context.jsx   # Contexto global con useReducer
│   ├── App.jsx                  # Componente principal
│   ├── History.jsx              # Panel lateral de historial
│   ├── main.jsx                 # Punto de entrada
│   └── index.css                # Estilos globales
├── express/
│   ├── server.js                # Servidor Express con LowDB
│   ├── server_db.js             # Servidor Express con MongoDB
│   ├── db.json                  # Base de datos local (LowDB)
│   └── .env                     # Variables de entorno (no subir a GitHub)
├── .gitignore
└── README.md
```
 
---
 
## 👤 Autor
 
**Jesús Daniel Espinoza Vázquez**
- GitHub: [@jedesvaz](https://github.com/jedesvaz)
 