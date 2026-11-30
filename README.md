# App de Usuarios y Contacto

## Backlog - Hito 2

### ✅ Piezas terminadas
- [x] **almacen.js**: CRUD completo sobre localStorage (usuarios y mensajes)
- [x] **validacion.js**: 11 funciones de validación puras, reutilizables
- [x] **Formulario Registro**: 6 campos + validaciones cruzadas (password/repetir, edad ≥ 13)
- [x] **Formulario Contacto**: 6 campos + validación condicional (teléfono obligatorio si "prefiero llamada")
- [x] **Validación en tiempo real**: blur + input en campos tocados, sin alert, con ARIA
- [x] **Vista Usuarios**: tabla con delegación de eventos (editar/borrar)
- [x] **Vista Mensajes**: lista con botón borrar por delegación
- [x] **Confirmación borrado**: `<dialog>` nativo
- [x] **Persistencia**: localStorage sobrevive a recarga
- [x] **Cookie contacto**: nombre/email 1 año, rellena al cargar
- [x] **Contador caracteres**: mensaje contacto (0-500)
- [x] **Accesibilidad**: `novalidate`, `aria-invalid`, `aria-describedby`, foco al primer error

### ❌ Qué falta / mejoras pendientes
- [ ] Sanitización de salida (XSS) al renderizar datos de usuario
- [ ] Hash de contraseña (Web Crypto API) aunque no se guarde
- [ ] Tests unitarios (Vitest/Jest) para validacion.js y almacen.js
- [ ] Paginación/búsqueda en listas si crecen
- [ ] Modo oscuro / temas
- [ ] Internacionalización (i18n) de mensajes
- [ ] Service Worker para offline

### 💪 Qué ha costado más
1. **Validación cruzada en tiempo real**: sincronizar `repetir` mientras se escribe `password` y `telefono` al cambiar `prefiereLlamada` sin bucles ni parpadeos.
2. **Delegación de eventos única**: un solo listener en `document` que distingue editar/borrar y colección (usuarios/mensajes) sin `onclick` en HTML.
3. **Cookies + localStorage together**: que el formulario de contacto recuerde datos entre sesiones sin afectar al de registro.
4. **ARIA dinámico**: poner/quitar `aria-invalid` y `aria-describedby` solo en campos con error real, no en todos.

---

## Mapa de validación

| Formulario | Campo | Regla | Mensaje de error |
|------------|-------|-------|------------------|
| Registro | usuario | required, 2-30 chars | "Este campo es obligatorio" |
| Registro | email | required, regex RFC5322 simplificado | "Correo electrónico no válido" |
| Registro | password | required, ≥8, 1 mayúscula, 1 número | "La contraseña debe tener: mínimo 8 caracteres, una mayúscula, un número" |
| Registro | repetir | required, === password | "Las contraseñas no coinciden" |
| Registro | nacimiento | required, ≤ hoy, edad ≥ 13 | "La fecha no puede ser futura" / "Debes tener al menos 13 años" |
| Registro | terminos | required (checked) | "Debes aceptar las condiciones" |
| Contacto | nombre | required, 2-50 chars | "Este campo es obligatorio" |
| Contacto | email | required, regex RFC5322 simplificado | "Correo electrónico no válido" |
| Contacto | telefono | opcional; si lleno: regex dígitos/espacios/+/-/mín 9 | "Teléfono no válido (mínimo 9 dígitos)" |
| Contacto | prefiereLlamada | si checked → telefono required | "El teléfono es obligatorio si prefieres que te llamen" |
| Contacto | motivo | required (select) | "Selecciona un motivo" |
| Contacto | mensaje | required, 10-500 chars | "El mensaje debe tener al menos 10 caracteres" / "El mensaje no puede superar 500 caracteres" |

---

## Cómo ejecutar

```bash
# Desde la carpeta public/
npx serve .
# o cualquier servidor estático (VS Code Live Server, python -m http.server, etc.)
```

Abre `http://localhost:3000` (o el puerto que use tu servidor).

## Estructura

```
public/
├── index.html
├── css/
│   └── styles.css
└── js/
    ├── almacen.js      # Capa de datos (localStorage)
    ├── validacion.js   # Funciones puras de validación
    └── app.js          # Lógica de UI, eventos, render
```

## Commits (guía)

- `feat: almacen.js CRUD localStorage`
- `feat: validacion.js 11 validadores puros`
- `feat: formulario registro + validación tiempo real`
- `feat: formulario contacto + validación condicional + cookie`
- `feat: vistas usuarios/mensajes + delegación + dialog borrado`
- `chore: README + mapa validación + backlog hito 2`

Etiqueta final: `h2`