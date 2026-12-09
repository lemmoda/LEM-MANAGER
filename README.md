# LEM MODA POS

Interfaz inicial moderna para el punto de venta de LEM MODA. Incluye una vista previa interactiva y una base técnica preparada para Vercel y Google Sheets.

## Incluye
- Dashboard adaptable a escritorio y móvil.
- Navegación por ventas, caja, inventario, egresos, taller, reportes y usuarios.
- Iconos vectoriales SVG integrados.
- Vista previa con datos demostrativos.
- Endpoint de salud y estructura inicial para leer Google Sheets.
- Configuración de despliegue en Vercel.

## Ejecutar localmente
1. Instala Node.js 20 o superior.
2. Descomprime el proyecto.
3. Ejecuta `npm install`.
4. Ejecuta `npx vercel dev` o `npm run dev`.
5. Abre la URL local que indique Vercel.

La vista previa funciona con datos de demostración sin credenciales.

## Google Sheets
Copia `.env.example` a `.env` y configura las variables. Comparte cada hoja con el correo de la cuenta de servicio con permiso de lector mientras se prueba la integración.

**No subas nunca archivos JSON de claves privadas ni `.env` a GitHub.** La clave compartida previamente debe revocarse y sustituirse. En Vercel, configura las variables desde Project Settings → Environment Variables.

## GitHub
```bash
git init
git add .
git commit -m "feat: arquitectura inicial LEM Moda POS"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/lem-moda-pos.git
git push -u origin main
```

## Estado y límites de esta entrega
Esta versión es una **vista previa funcional de interfaz**, con datos de ejemplo. No está lista para registrar ventas reales ni para producción: falta inspeccionar la estructura real de las hojas, definir el modelo de usuarios, implementar escritura transaccional/validaciones, Drive privado, auditoría y pruebas. El login responde 501 intencionalmente para impedir acceso ficticio. No se incluye ni se necesita el archivo `service-account-key.json`.
