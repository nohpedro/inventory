---
name: validar-inventario
description: Valida la historia de ordenamiento de Swag Labs, su trazabilidad con Jira y las pruebas UI Playwright.
---

1. Lee `SwagLabs_Sorting_Inventory_User_Story.md`. Si recibes un enlace Jira y Atlassian MCP está disponible, consulta la historia y señala discrepancias antes de cambiar el alcance.
2. Contrasta cada criterio con `specs/inventory-sorting.md` y `tests/inventory-sorting.spec.ts`.
3. Si cambian los criterios, actualiza el plan y los casos afectados. Inspecciona la UI para confirmar los selectores; reutiliza el Page Object.
4. Ejecuta `npm test`. Si falla, revisa el mensaje y la traza en el reporte. Distingue entre un defecto visible, un problema del test y un bloqueo de entorno.
5. Informa cobertura, resultado y evidencia. Solicita una decisión si Jira y el Markdown discrepan en el comportamiento esperado.
