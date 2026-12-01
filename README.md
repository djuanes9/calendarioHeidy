# Calendario de notitas para Heidy 🤍

Aplicación React para descubrir una nota romántica cada día de diciembre de 2026.

## Personalizar las notas
Edita `src/notas.js`. Cada elemento tiene:
- `dia`: número de día (1 al 31)
- `titulo`: título que aparece en la nota
- `mensaje`: texto de la nota

Puedes cambiar los 31 mensajes por tus propias palabras sin modificar `App.js`.

## Cómo funciona
- Cada día se habilita en su fecha correspondiente de diciembre de 2026.
- Las notas de días anteriores permanecen disponibles.
- Los días leídos quedan marcados y el progreso se guarda en el navegador mediante `localStorage`.
- No necesita base de datos ni servidor para guardar el progreso de ese navegador.

## Ejecutar
```bash
npm install
npm start
```

## Publicar
Puedes desplegar el proyecto en Vercel conectando el repositorio o importando esta carpeta.
