<h1 align="center">🔄 Angular Observables State Pattern</h1>

<p align="center">
  <img src="https://img.shields.io/badge/Angular-12-DD0031?logo=angular&logoColor=white" alt="Angular" />
  <img src="https://img.shields.io/badge/TypeScript-4.x-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/RxJS-State%20Management-B7178C" alt="RxJS" />
  <img src="https://img.shields.io/badge/Status-Completed-brightgreen" alt="Completed" />
</p>

<p align="center">
  <a href="https://github.com/alobuuls/angular-observables-state-pattern" target="_blank"><img src="https://img.shields.io/badge/GitHub-Repository-181717?logo=github&logoColor=white" alt="Repository" /></a>
  <a href="https://github.com/alobuuls/angular-observables-state-pattern/stargazers" target="_blank"><img src="https://img.shields.io/github/stars/alobuuls/angular-observables-state-pattern?style=social" alt="GitHub Stars" /></a>
  <a href="https://github.com/alobuuls/angular-observables-state-pattern/commits/main" target="_blank"><img src="https://img.shields.io/github/last-commit/alobuuls/angular-observables-state-pattern" alt="Last Commit" /></a>
</p>

---

## 📑 Table of Contents

* [🔄 Angular Observables State Pattern](#-angular-observables-state-pattern)

  * [🌐 Live Demo](#-live-demo)
  * [📖 Description](#-description)
  * [⚙️ System Requirements](#️-system-requirements)
  * [🚀 Project Installation](#-project-installation)
  * [▶️ Run the Project](#️-run-the-project)
  * [🧠 Project Architecture](#-project-architecture)
  * [✨ Features](#-features)
  * [🛠 Technologies Used](#-technologies-used)
  * [📁 Project Structure](#-project-structure)
  * [🔥 Best Practices Implemented](#-best-practices-implemented)
  * [🎯 Project Goal](#-project-goal)
  * [📄 License](#-license)

---

## 🌐 Live Demo

🔗 https://alobuuls.github.io/angular-observables-state-pattern/

---

## 📖 Description

> [!NOTE]
> Angular 12 application that demonstrates multiple component communication patterns and state management techniques using RxJS and BehaviorSubject.

The project explores communication through `@Input`, `@Output`, shared services, manual subscriptions, and the Async Pipe while following Angular best practices and reusable component architecture.

---

## ⚙️ System Requirements

Before running the project, make sure you have installed:

* 📦 **Node.js:** `v12.14.x – v14.x` *(recommended: v14.21.3 LTS)*
* 📦 **npm:** `v6+`
* 🅰️ **Angular CLI:** `v12.x`

---

## 🔍 Verify Installed Versions

Run the following commands in your terminal:

```bash
node -v
npm -v
ng version
```

---

## 🚀 Project Installation

### 1️⃣ Clone the repository

```bash
git clone git@github.com:alobuuls/angular-observables-state-pattern.git

cd angular-observables-state-pattern
```

### 2️⃣ Install dependencies

```bash
npm install
```

---

## ▶️ Run the Project

Start the development server:

```bash
ng serve
```

Then open:

```text
http://localhost:4200
```

---

## 🧠 Project Architecture

The application follows a modular communication architecture focused on RxJS observables and reusable Angular components.

### 📦 State Service

Responsible for:

* Shared state management
* BehaviorSubject implementation
* Observable streams
* State updates
* Component synchronization

### 📦 Page One

Responsible for:

* Data emission
* State updates
* Parent-child communication

### 📦 Page Two

Responsible for:

* Manual observable subscriptions
* Subscription lifecycle management
* Reactive data consumption

### 📦 Page Three

Responsible for:

* Async Pipe implementation
* Reactive state updates
* Observable-based rendering

### 📦 Form Component

Responsible for:

* User input management
* Event emission
* Reusable form logic

### 📦 Card Component

Responsible for:

* Data presentation
* Reusable UI rendering
* Input-based communication

---

## ✨ Features

* 🔄 Shared state with BehaviorSubject
* 📡 Observable-based communication
* 📤 @Output event emission
* 📥 @Input property binding
* ⚡ Async Pipe implementation
* 🔔 Manual subscription management
* 🧩 Reusable Angular components
* 🧠 Reactive state updates
* 📦 Service-based architecture
* 🎯 Strong typing with TypeScript
* 🚀 Component communication patterns

---

## 🛠 Technologies Used

| Technology      | Purpose              |
| --------------- | -------------------- |
| Angular 12      | Framework            |
| TypeScript      | Application Logic    |
| RxJS            | Reactive Programming |
| BehaviorSubject | State Management     |
| Angular Forms   | Form Handling        |
| Angular Router  | Navigation           |
| HTML5           | Structure            |
| CSS3            | Styling              |

---

## 📁 Project Structure

```text
angular-observables-state-pattern/

├── src/
│
├── app/
│   │
│   ├── components/
│   │   ├── card/
│   │   └── form/
│   │
│   ├── pages/
│   │   ├── page-one/
│   │   ├── page-two/
│   │   └── page-three/
│   │
│   ├── services/
│   │   └── state.service.ts
│   │
│   ├── interfaces/
│   │   └── data.interface.ts
│   │
│   ├── routes.ts
│   └── app.module.ts
│
├── environments/
│   ├── environment.ts
│   └── environment.prod.ts
│
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

---

## 🔥 Best Practices Implemented

* Reactive programming with RxJS
* Centralized state management
* Separation of concerns
* Component communication patterns
* Smart use of Async Pipe
* Subscription lifecycle management
* Strong typing with TypeScript interfaces
* Reusable component architecture
* Service abstraction
* Scalable Angular organization

---

## 🎯 Project Goal

Practice and strengthen Angular communication and state management concepts through the implementation of different reactive patterns:

* RxJS Fundamentals
* BehaviorSubject
* Shared State Management
* @Input / @Output Communication
* Async Pipe
* Observable Subscriptions
* Component Architecture
* Angular Services
* Dependency Injection
* Front-End Architecture

---

## 📄 License

This project is intended for educational and portfolio purposes.

Created by **Alondra Francisco**.
