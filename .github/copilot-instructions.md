# QA de Swag Labs

- La historia local es `SwagLabs_Sorting_Inventory_User_Story.md`. El plan y la trazabilidad viven en `specs/inventory-sorting.md`.
- Usa Playwright Test y TypeScript. Ejecuta la suite con `npm test` y abre su informe con `npm run report`.
- Jira aporta requisitos mediante Atlassian MCP. La suite ejecuta las pruebas directamente contra SauceDemo.
- Conserva las credenciales de cualquier cuenta personal fuera del repositorio. Los datos públicos de SauceDemo viven en `tests/fixtures/demo-user.ts`.
- Responde en español y reporta únicamente resultados observados.
