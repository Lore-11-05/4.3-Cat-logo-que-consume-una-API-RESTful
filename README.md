# Catálogo que consume una API RESTful

Este proyecto es un catálogo interactivo desarrollado en Angular que consume la API pública de Rick and Morty.

## API Utilizada
* **API:** [Rick and Morty API](https://rickandmortyapi.com/)
* **Endpoints:**
  * `GET /api/character?page={n}` - Obtiene la lista paginada de personajes.
  * `GET /api/character/{id}` - Obtiene un personaje por ID.

## Campos Mostrados
* Imagen (`image`)
* Nombre (`name`)
* Especie (`species`)
* Estado (`status`)

## Cómo ejecutar el proyecto
1. Instalar dependencias:
   \`\`\`bash
   npm install
   \`\`\`
2. Ejecutar el servidor de desarrollo:
   \`\`\`bash
   ng serve
   \`\`\`
3. Abrir en el navegador `http://localhost:4200`

## Extras implementados
* Paginación (Anterior / Siguiente).
* Buscador por nombre.

## Capturas de Pantalla
### Lista de personajes
![Lista](capturas/lista.png)

### Estado de error
![Error](capturas/error.png)

---
*Proyecto desarrollado para la materia de Desarrollo de Software Frontend III.*