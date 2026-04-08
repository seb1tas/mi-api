# Mi API REST de Usuarios
## Instalación
```
git clone <url-del-repo>
cd mi-api
npm install
```
## Ejecución
```
node index.js
```
## Autenticación
Todas las peticiones requieren el header:
```
x-api-key: mi-clave-secreta-2024
```
## Endpoints
| Método | Ruta | Descripción |
|---------|-------------------|---------------------------|
| GET | /usuarios | Listar todos |
| GET | /usuarios/:id | Obtener uno por ID |
| POST | /usuarios | Crear usuario |
| PUT | /usuarios/:id | Actualizar usuario |
| DELETE | /usuarios/:id | Eliminar usuario |
| GET | /usuarios?rol=X | Filtrar por rol 




/* * -------------------------------------------------------
![Image](https://github.com/user-attachments/assets/0617108f-01cb-4a88-a7ce-34cd857eb43b)
![Image](https://github.com/user-attachments/assets/d6469d43-7759-4478-b1b0-f8e573fa8644)
![Image](https://github.com/user-attachments/assets/a6ef4d7a-90cd-4197-b29d-1b5ab1e5c0a2)
![Image](https://github.com/user-attachments/assets/7d917a1f-52f3-4163-a67c-a3fe4c1a0427)
![Image](https://github.com/user-attachments/assets/05da8da6-4765-44a4-ad57-41843fabaaed)
![Image](https://github.com/user-attachments/assets/59bfd685-fff1-487a-9dde-2f5bafc50139)
![Image](https://github.com/user-attachments/assets/deb7cba3-e911-4ef6-8143-b3a66c5941bd)
![Image](https://github.com/user-attachments/assets/6cd95b28-449f-4f9b-8a58-bad722e3f029)
![Image](https://github.com/user-attachments/assets/d560d626-73db-42f9-8090-a5c230155e72)
![Image](https://github.com/user-attachments/assets/d5a54f48-f500-4385-ac45-5f8110022291)
![Image](https://github.com/user-attachments/assets/22cb0220-cca6-4a92-abc0-0fdd75beaf4f)
![Image](https://github.com/user-attachments/assets/a832ea22-9c36-4e99-843c-8fe8da9f2ee0)
![Image](https://github.com/user-attachments/assets/42439c0b-ae6b-432d-9f10-5ff8c85bea1c)
![Image](https://github.com/user-attachments/assets/3795aa3e-0c1e-4c55-8ee3-7728ef9b39da)
![Image](https://github.com/user-attachments/assets/884afd53-b92f-4332-98e9-73f5802ff9a1)
![Image](https://github.com/user-attachments/assets/f51962e8-9222-4f9f-85e2-6c5dc2519199)
/* * -------------------------------------------------------



/* * -------------------------------------------------------
 * INVESTIGACIÓN: Operaciones Síncronas vs Asíncronas (fs)
 * -------------------------------------------------------
 * * 1. Operaciones Síncronas (readFileSync / writeFileSync):
 * - Son BLOQUEANTES. Detienen todo el "Event Loop" de Node.js.
 * - Si un archivo es pesado o el disco está lento, el servidor 
 * NO puede atender a ningún otro usuario hasta que termine.
 * - Ejemplo: Si 10 personas entran al tiempo, la 10ma tiene 
 * que esperar a que pasen las 9 anteriores.
 * * 2. Operaciones Asíncronas (fs.promises / readFile):
 * - Son NO BLOQUEANTES. Delegan la tarea al sistema operativo.
 * - El servidor sigue libre para responder otras peticiones 
 * mientras el archivo se lee o escribe en "segundo plano".
 * - Es el estándar para aplicaciones en PRODUCCIÓN (reales).
 * * CONCLUSIÓN: Para ejercicios simples funcionan las síncronas, 
 * pero en una API real siempre usaremos 'fs.promises' con 
 * async/await para que el servidor sea rápido y eficiente.
 * -------------------------------------------------------
 */
