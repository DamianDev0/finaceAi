#!/bin/bash

echo "🚀 Creando estructura escalable para React Native..."

# Carpeta principal app
mkdir -p app/{features,components,constants,hooks,utils,services,store,navigation}

# Features base
mkdir -p app/features/{auth,profile,dashboard}

# Subcarpetas para auth
mkdir -p app/features/auth/{components,hooks,services,screens}

# Atomic Design en components
mkdir -p app/components/{atoms,molecules,organisms}

# Store (Redux Toolkit)
mkdir -p app/store/{slices,selectors}

# Navigation
mkdir -p app/navigation/{stacks,tabs}

# Tests
mkdir -p tests/{unit,integration,e2e}

# Assets
mkdir -p assets/{images,fonts,icons}

# Scripts
mkdir -p scripts

# Archivos boilerplate básicos
touch app/App.tsx
touch app/services/api.ts
touch app/constants/routes.ts
touch app/utils/formatDate.ts
touch app/store/index.ts
touch app/store/hooks.ts
touch app/store/slices/authSlice.ts
touch app/navigation/AppNavigator.tsx

echo "✅ Estructura creada con éxito!"
