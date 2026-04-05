# 🔐 Login y Seguridad - Proyecto Full Stack (ISPC)

Este repositorio contiene un sistema completo de autenticación y gestión de usuarios, desarrollado con una arquitectura desacoplada para la materia **Programación III**.

---

## 🚀 Tecnologías Utilizadas

| Capa | Tecnología | Descripción |
| :--- | :--- | :--- |
| **Frontend** | ![Angular](https://img.shields.io/badge/Angular-DD0031?style=flat&logo=angular&logoColor=white) | Interfaz moderna con Glassmorphism y SweetAlert2. |
| **Backend** | ![Django](https://img.shields.io/badge/Django-092E20?style=flat&logo=django&logoColor=white) | API REST con JWT y lógica de seguridad OTP. |
| **Database** | ![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=flat&logo=postgresql&logoColor=white) | Almacenamiento persistente de usuarios. |

---

## 📂 Estructura del Workspace

- **`ISPC-ProgIII-Front-main/login-frontend/`**: Cliente Angular (Interfaz de usuario).
- **`ISPC-ProgIII-main/`**: Servidor Django (Lógica y API).

---

## 🛠️ Configuración Inicial

### 1️⃣ Levantar el Backend (Django)

```bash
# Entrar a la carpeta
cd ISPC-ProgIII-main

# Crear y activar entorno virtual (Windows)
python -m venv .venv
.\.venv\Scripts\Activate.ps1

# Instalar dependencias
pip install -r requirements.txt

# Configurar base de datos en PostgreSQL
# CREATE DATABASE ispc_db;

# Migrar y correr el servidor
python manage.py migrate
python manage.py runserver
```

---

### 2️⃣ Levantar el Frontend (Angular)

```bash
# Entrar a la carpeta
cd ISPC-ProgIII-Front-main/login-frontend

# Instalar paquetes
npm install

# Iniciar servidor de desarrollo
npm start
```

---

## 🔑 Funcionalidades Implementadas

- ✅ Login & Registro: Flujo completo de autenticación segura.
- ✅ Diseño Glassmorphism: Estética moderna con fondos oscuros y efectos de desenfoque.
- ✅ Recuperación OTP: Sistema de envío de códigos de un solo uso para reset de password.
- ✅ Feedback Profesional: Modales personalizados con SweetAlert2 adaptados al tema oscuro.

---

## 📡 Puntos de Enlace (API)

**Base URL:** `http://localhost:8000/api`

- `POST /register/` → Alta de nuevos perfiles.
- `POST /login/` → Obtención de tokens de acceso.
- `POST /password-recovery/request-otp/` → Disparo de recuperación.

---

## 🎓 Proyecto Académico

**Programación III - ISPC 2026**
