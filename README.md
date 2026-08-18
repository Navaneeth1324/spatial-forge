# ⚡ SpatialForge — AI-Assisted 3D Modeling Studio & Copilot

> A modern in-browser 3D modeling workspace and AI copilot (like a lightweight, AI-powered Blender). Describe any 3D object in natural language, and SpatialForge procedurally synthesizes, scripts, and arranges 3D parametric meshes with full **X, Y, Z coordinate gizmos**, real-time PBR material shaders, scene hierarchy outliners, and one-click **`.GLTF` / `.GLB` / `.STL` (3D-Printable)** exports.

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue.svg)](https://www.typescriptlang.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.173-black.svg)](https://threejs.org/)
[![React Three Fiber](https://img.shields.io/badge/R3F-8.18-cyan.svg)](https://docs.pmnd.rs/react-three-fiber)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)]()

---

## 🖥️ Studio Layout (Blender-Inspired)

```
┌────────────────────────────────────────────────────────────────────────────────────────┐
│  ⚡ SpatialForge Studio v1.0    [ ＋ Add Mesh ] [ 🪄 AI Prompt ] [ 💾 Export GLTF/STL ] │
├──────────────────────────┬──────────────────────────────────────────┬──────────────────┤
│ 📦 SCENE OUTLINER        │ 🌐 3D VIEWPORT (X, Y, Z Grid & Gizmo)    │ 🎨 PROPERTIES    │
│                          │                                          │                  │
│ ▾ 🚀 Hovercraft_Root     │            ▲ Y (Green)                   │ • Transform:     │
│   ├── 🔷 Main_Chassis    │            │                             │   X: [ 0.00 ]    │
│   ├── 🔘 Engine_Left     │            │    ┌──────────┐             │   Y: [ 1.50 ]    │
│   ├── 🔘 Engine_Right    │            │    │ 3D Model │             │   Z: [-0.50 ]    │
│   └── 💡 Glow_Exhaust    │            │    └────┬─────┘             │ • Dimensions:    │
│                          │            │         │                   │   W: 2.4 H: 1.2  │
│ 💡 Directional_Sun       │  ──────────┼─────────┼──────────► X (Red)│ • Material:      │
│ 🎥 Perspective_Camera    │           /          │ (Gizmo)           │   Metallic: 0.85 │
│                          │          /                               │   Roughness: 0.2 │
│                          │         ▼ Z (Blue)                       │   Emission: Cyan │
├──────────────────────────┴──────────────────────────────────────────┴──────────────────┤
│ 💬 AI 3D COPILOT & SCRIPT CONSOLE                                                      │
│ [ Prompt: "Add two circular plasma thrusters on the rear and move them +1.5 on X"  ] ↵ │
└────────────────────────────────────────────────────────────────────────────────────────┘
```

---

## 🏗️ System Architecture & Workflow

```
   ┌────────────────────────────────────────────────────────┐
   │     User Prompt ("Generate a low-poly sci-fi fighter   │
   │       with twin plasma thrusters and swept wings")     │
   └───────────────────────────┬────────────────────────────┘
                               │
   ┌───────────────────────────▼────────────────────────────┐
   │         AI 3D Parametric Mesh Synthesizer              │
   │  Compiles natural language into compound Three.js node │
   │  primitives, transform offsets [x, y, z], and PBR maps │
   └───────────────────────────┬────────────────────────────┘
                               │
   ┌───────────────────────────▼────────────────────────────┐
   │             SpatialForge 3D Scene Manager              │
   │  • Attaches interactive X, Y, Z Transform Gizmos       │
   │  • Updates Blender-style hierarchical Outliner tree    │
   │  • Computes bounding box dimensions & surface normals  │
   └───────────────────────────┬────────────────────────────┘
                               │
            ┌──────────────────┼──────────────────┐
            ▼                  ▼                  ▼
   ┌─────────────────┐┌─────────────────┐┌─────────────────┐
   │ Interactive 3D  ││ Real-time Scene ││ Universal 3D    │
   │ Transform Gizmo ││ Hierarchy Tree  ││ Export (.GLTF,  │
   │ (Translate/Rot) ││ & Material PBR  ││ .OBJ, .STL)     │
   └─────────────────┘└─────────────────┘└─────────────────┘
```

---

## ✨ Features & Capabilities

### 1. 🤖 Natural Language 3D Synthesis & Editing
* **Text-to-Mesh:** Generate complex compound objects (Spaceships, Mech Titans, Medieval Castles, Quadcopter Drones, Modern Furniture, Kinetic Sculptures).
* **Parametric Presets:** Instant generation with quick preset chips and confetti celebrations.

### 2. 🎛️ Interactive X, Y, Z Transform Gizmos
* **Full 3-Axis Gizmos:** Direct on-screen Translate, Rotate, and Scale handles with real-time numeric sync.
* **Coordinate HUD:** Color-coded 3D axis indicators (Red = X, Green = Y, Blue = Z).
* **View Snaps:** Quick camera switches to **Top (Z)**, **Front (Y)**, **Right (X)**, and **Isometric** views.

### 3. 📦 Blender-Style Scene Outliner
* Hierarchical tree view of all scene meshes.
* Double-click to rename nodes.
* Instant mesh duplication (<kbd>Shift + D</kbd>), visibility toggling (<kbd>Eye</kbd>), and deletion (<kbd>X / Del</kbd>).

### 4. 🎨 PBR Material Lab & Shaders
* Real-time sliders for **Base Color**, **Metallic**, **Roughness**, **Emission Glow**, and **Wireframe** mode.

### 5. 💾 Universal 3D File Exporters
* **Binary `.GLB` / JSON `.GLTF`:** For WebGL, Unity, Unreal Engine, and Godot.
* **`.STL` Format:** Direct binary export ready for **3D Printers**.
* **Wavefront `.OBJ`:** Compatible with Blender, Maya, and Cinema4D.

---

## ⚡ Quickstart (Run Locally)

```bash
# 1. Clone repository
git clone https://github.com/Navaneeth1324/spatial-forge.git

# 2. Navigate to directory
cd spatial-forge

# 3. Install dependencies
npm install

# 4. Start local development server
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## ⌨️ Keyboard Shortcuts (Blender Standard)

| Shortcut | Action |
| :--- | :--- |
| **<kbd>G</kbd>** | Switch to **Translate / Grab** Gizmo Mode |
| **<kbd>R</kbd>** | Switch to **Rotate** Gizmo Mode |
| **<kbd>S</kbd>** | Switch to **Scale / Resize** Gizmo Mode |
| **<kbd>X</kbd> / <kbd>Delete</kbd>** | Delete selected 3D mesh |
| **<kbd>Ctrl/Cmd</kbd> + <kbd>Z</kbd>** | Undo last scene action |
| **Double Click (Outliner)** | Rename mesh node |

---

## 🚀 Pushing to GitHub (`Navaneeth1324`)

In your terminal:

```bash
# 1. Create the repository on GitHub and push in 1 command
gh repo create spatial-forge --public --source=. --remote=origin --push
```

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).
