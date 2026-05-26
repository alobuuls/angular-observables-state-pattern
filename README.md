# 🚀 Angular Observables State Pattern

Aplicación desarrollada en **Angular 12** que demuestra diferentes formas de comunicación entre componentes y manejo de estado utilizando RxJS.

El proyecto incluye comunicación con `@Input`, `@Output` y estado compartido con `BehaviorSubject`.

---

## ⚙️ Requisitos del sistema

Antes de ejecutar el proyecto, asegúrate de tener instalado:

- 📦 **Node.js:** `v14.x` o `v16.x` *(preferiblemente v14.21.3)*
- 📦 **npm:** `v6+`
- 🅰️ **Angular CLI:** `v12.x`

---

## 🔍 Verificar versiones instaladas

```bash
node -v
npm -v
ng version
```

---

## 🚀 Instalación del proyecto

### 1️⃣ Clonar el repositorio

```bash
git clone <URL_DEL_REPO>
cd observable2
```

### 2️⃣ Instalar dependencias

```bash
npm install
```

---

## ▶️ Ejecutar el proyecto

```bash
ng serve
```

Luego abre:

```bash
http://localhost:4200
```

---

## 🧠 Arquitectura del proyecto

Este proyecto muestra tres patrones de comunicación:

### 📌 Page 1 (Emitter)

- Envía datos usando `@Output`
- Interactúa con el estado global

### 📌 Page 2 (Subscriber clásico)

- Se suscribe manualmente al Observable
- Usa `Subscription` y `ngOnDestroy`

### 📌 Page 3 (Reactive)

- Usa `async pipe`
- Emite y recibe estado simultáneamente

---

## 📦 Componentes

### 📦 FormComponent

- Emite datos hacia el padre
- Usa `@Input` + `@Output`

### 📦 CardComponent

- Renderiza listas de datos
- Recibe datos vía `@Input`

---

## ⚙️ Funcionalidades principales

- 🔄 Comunicación entre componentes
- 📡 Estado compartido con `BehaviorSubject`
- 🧠 Manejo de arrays reactivos
- 📤 `@Input` / `@Output` communication
- ⚡ `async pipe` vs subscription manual
- 🧩 Reutilización de componentes

---

## 🧰 Tecnologías utilizadas

- 🅰️ Angular 12
- ⚡ TypeScript
- 🔄 RxJS (BehaviorSubject)
- 🌐 Angular Forms

---

## 📁 Estructura del proyecto

```bash
src/app/
├── components/
│   ├── form/
│   ├── card/
├── pages/
│   ├── page-one/
│   ├── page-two/
│   ├── page-three/
├── services/
│   └── state.service.ts
├── interfaces/
│   └── data.interface.ts
├── routes.ts
```

---

## 🔥 Conceptos implementados

- BehaviorSubject con arrays
- Component communication patterns
- `@Input` / `@Output`
- async pipe vs subscribe manual
- RxJS state updates (immutable arrays)
- Angular reactive architecture basics

---

## 📄 Licencia

Proyecto educativo para aprender patrones de comunicación y estado en Angular.
