# 📋 Archivos Utilizados para Crear los Formularios

## 🎯 Archivos Principales

### **1. Formulario Principal (Componente React)**
📍 **`src/components/VideosPage.tsx`**
- **Rol:** Componente principal que contiene todo el formulario
- **Contiene:**
  - Interfaz del usuario (UI)
  - Lógica del formulario
  - Manejo de estado (useState)
  - Validaciones
  - Manejo de datos

---

## 🧩 Componentes UI (shadcn/ui)

Estos son componentes reutilizables importados desde `src/components/ui/`:

### **1. Dialog (Modal del Formulario)**
📍 **`src/components/ui/dialog.tsx`**
- **Rol:** Crea el modal/popup del formulario
- **Usado para:**
  - Mostrar el formulario de agregar/editar video
  - DialogHeader, DialogTitle, DialogDescription, DialogFooter

### **2. Input (Campos de Entrada)**
📍 **`src/components/ui/input.tsx`**
- **Rol:** Campo de texto simple
- **Usado para:**
  - Título del video
  - URL del video
  - Imagen del video

### **3. Textarea (Texto Multi-línea)**
📍 **`src/components/ui/textarea.tsx`**
- **Rol:** Campo de texto grande
- **Usado para:**
  - Descripción del video
  - Objetivos pedagicos

### **4. Label (Etiquetas)**
📍 **`src/components/ui/label.tsx`**
- **Rol:** Texto descriptivo de los campos
- **Usado para:**
  - Etiquetas "Título *", "Description *", etc.

### **5. Select (Dropdown)**
📍 **`src/components/ui/select.tsx`**
- **Rol:** Menú desplegable
- **Usado para:**
  - Grupo Muscular (dropdown con opciones de BD)
  - Équipement (dropdown con opciones de BD)
  - Sous-catégorie pédagogique
  - Thématique psychologique
  - Public cible
  - SelectTrigger, SelectContent, SelectItem, SelectValue

### **6. Button (Botones)**
📍 **`src/components/ui/button.tsx`**
- **Rol:** Botones clicables
- **Usado para:**
  - Botones de acción (Agregar, Modifier, Supprimer)
  - Choice chips (tabs de tipo de contenido)
  - Botón de subir imagen

### **7. Card (Tarjetas)**
📍 **`src/components/ui/card.tsx`**
- **Rol:** Contenedor con borde
- **Usado para:**
  - Tarjetas de cada video en la grilla
  - Cards de categorías

### **8. Badge (Insignias)**
📍 **`src/components/ui/badge.tsx`**
- **Rol:** Etiquetas visuales
- **Usado para:**
  - Badges de categoría (Grupos musculaires, etc.)
  - Badges de dificultad (Débutant, Intermédiaire, Avancé)
  - Contadores

### **9. Tabs (Pestañas)**
📍 **`src/components/ui/tabs.tsx`**
- **Rol:** Organización de contenido en pestañas (NO usado actualmente)
- **Importado pero no usado en el código actual**

---

## 🔌 Servicios (Conexión con Base de Datos)

### **1. Servicio de Grupos Musculares**
📍 **`src/services/muscularGroupsService.ts`**
- **Rol:** Obtiene los grupos musculares de la BD
- **Funciones:**
  ```typescript
  - getMuscularGroups(): Promise<MuscularGroup[]>
  - getMuscularGroupById(id: number): Promise<MuscularGroup | null>
  ```
- **Usado para:** Poblar el dropdown "Groupe Musculaire"

### **2. Servicio de Equipamiento**
📍 **`src/services/equipmentService.ts`**
- **Rol:** Obtiene las categorías de equipamiento de la BD
- **Funciones:**
  ```typescript
  - getEquipmentCategories(): Promise<EquipmentCategory[]>
  - getEquipmentCategoryById(id: number): Promise<EquipmentCategory | null>
  ```
- **Usado para:** Poblar el dropdown "Équipement"

### **3. Servicio de Contenidos**
📍 **`src/services/contentsService.ts`**
- **Rol:** CRUD completo de contenidos/videos
- **Funciones:**
  ```typescript
  - createContent(content): Promise<Content | null>  ← Crea con ID automático
  - getContents(): Promise<Content[]>                ← Lee todos
  - getContentById(id): Promise<Content | null>       ← Lee uno
  - updateContent(id, content): Promise<Content>      ← Actualiza
  - deleteContent(id): Promise<boolean>              ← Elimina
  ```
- **Usado para:** Guardar, leer, actualizar y eliminar videos

### **4. Servicio de Subcategorías**
📍 **`src/services/contentSubcategoriesService.ts`**
- **Rol:** Obtiene subcategorías educativas
- **Funciones:**
  ```typescript
  - getSubcategoriesByParent(parent): Promise<ContentSubcategory[]>
  - getSubcategoryById(id): Promise<ContentSubcategory | null>
  ```
- **Usado para:** Poblar el dropdown de subcategorías en "Vidéos pédagogiques"

---

## 🔧 Configuración

### **1. Conexión a Supabase**
📍 **`src/lib/supabase.ts`**
- **Rol:** Configuración del cliente de Supabase
- **Código:**
  ```typescript
  import { createClient } from '@supabase/supabase-js';

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
  const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

  export const supabase = createClient(supabaseUrl, supabaseAnonKey);
  ```
- **Usado por:** Todos los servicios para conectar a la BD

### **2. Tipos TypeScript**
📍 **`src/types/types.ts`**
- **Rol:** Define interfaces y tipos
- **Usado para:** Tipado de datos (Client, Reservation, etc.)

---

## 🎨 Íconos (Lucide React)

Todos los íconos vienen de la librería `lucide-react`:

```typescript
import {
  Play,        // Icono de play
  Plus,        // Icono de agregar
  Search,      // Icono de búsqueda
  Clock,       // Icono de tiempo
  Dumbbell,    // Icono de grupos musculares
  GraduationCap,  // Icono de videos pedagógicos
  Heart,       // Icono de psicológico
  Edit,        // Icono de editar
  Trash2,      // Icono de eliminar
  Eye,         // Icono de vistas
  Zap,         // Icono de calorías
  // ... más
} from "lucide-react";
```

---

## 📊 Estructura Visual

```
src/
├── components/
│   ├── VideosPage.tsx                          ← Formulario principal
│   └── ui/
│       ├── dialog.tsx                          ← Modal
│       ├── input.tsx                           ← Campos de texto
│       ├── textarea.tsx                       ← Descripción
│       ├── select.tsx                         ← Dropdowns
│       ├── button.tsx                         ← Botones
│       ├── label.tsx                          ← Etiquetas
│       ├── card.tsx                           ← Tarjetas
│       ├── badge.tsx                          ← Insignias
│       └── ...
├── services/
│   ├── muscularGroupsService.ts               ← Grupos musculares
│   ├── equipmentService.ts                    ← Equipamiento
│   ├── contentsService.ts                     ← CRUD de videos
│   └── contentSubcategoriesService.ts         ← Subcategorías
├── lib/
│   └── supabase.ts                            ← Conexión BD
└── types/
    └── types.ts                                ← Tipos
```

---

## 🔄 Flujo de Datos

```
1. Usuario llena el formulario en VideosPage.tsx
   ↓
2. handleSaveVideo() llama a contentsService.createContent()
   ↓
3. contentsService usa supabase.ts para INSERT
   ↓
4. PostgreSQL genera el ID automáticamente
   ↓
5. Supabase devuelve el objeto con ID
   ↓
6. VideosPage recibe el objeto y actualiza el estado
```

---

## 📝 Archivos NO Modificados (solo importados)

Estos archivos son componentes de shadcn/ui que ya existían:
- `src/components/ui/*.tsx` - Solo se importan, no se modifican

---

## ✅ Resumen de Archivos Creados para el Formulario

| Archivo | Tipo | ¿Creado para este proyecto? |
|---------|------|-----------------------------|
| VideosPage.tsx | Componente | ✅ Sí, modificado |
| muscularGroupsService.ts | Servicio | ✅ Sí, creado |
| equipmentService.ts | Servicio | ✅ Sí, creado |
| contentsService.ts | Servicio | ✅ Sí, creado |
| contentSubcategoriesService.ts | Servicio | ✅ Sí, creado |
| ui/dialog.tsx | Componente | ❌ No (shadcn/ui) |
| ui/input.tsx | Componente | ❌ No (shadcn/ui) |
| ui/textarea.tsx | Componente | ❌ No (shadcn/ui) |
| ui/select.tsx | Componente | ❌ No (shadcn/ui) |
| ui/button.tsx | Componente | ❌ No (shadcn/ui) |
| ui/card.tsx | Componente | ❌ No (shadcn/ui) |
| ui/badge.tsx | Componente | ❌ No (shadcn/ui) |
| supabase.ts | Config | ✅ Ya existía |

---

## 🎯 Archivos Clave que TÚ Modificaste

Si necesitas editar algo del formulario, estos son los archivos importantes:

1. **`src/components/VideosPage.tsx`** - Lógica del formulario
2. **`src/services/contentsService.ts`** - Cómo se guardan los datos
3. **`src/services/muscularGroupsService.ts`** - Opciones del dropdown
4. **`src/services/equipmentService.ts`** - Opciones del dropdown

Todos los demás son componentes de UI que NO necesitas modificar.

