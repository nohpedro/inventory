# Plan de pruebas de inventario

Historia: [Sort Inventory Products by Name or Price](../SwagLabs_Sorting_Inventory_User_Story.md). Ticket del equipo: [SWAG-1](https://qatestjbpedro.atlassian.net/browse/SWAG-1).

**Precondición:** SauceDemo disponible. Cada caso inicia en una sesión nueva de Chromium con el usuario público `standard_user`.

| Caso | Acción | Resultado esperado |
| --- | --- | --- |
| INV-01 | Cambiar de Z→A a A→Z | Nombres en orden ascendente |
| INV-02 | Cambiar de A→Z a Z→A | Nombres en orden descendente |
| INV-03 | Cambiar de precio descendente a ascendente | Precios en orden numérico ascendente |
| INV-04 | Cambiar de precio ascendente a descendente | Precios en orden numérico descendente |
| INV-05 | Añadir la mochila, cambiar por los cuatro órdenes y abrir el carrito | La tarjeta conserva el botón Remove, el contador conserva 1 y el carrito contiene la mochila |

En INV-01 a INV-04 se comprueba que el selector muestra las cuatro opciones, que el resultado se aplica con la selección como única acción y que cada producto conserva nombre, descripción, precio, imagen y estado del carrito. Las comparaciones de precios admiten empates. Los escenarios están en [inventory-sorting.spec.ts](../tests/inventory-sorting.spec.ts).
