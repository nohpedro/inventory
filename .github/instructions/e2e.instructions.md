---
description: Convenciones para pruebas UI de SauceDemo.
applyTo: "tests/**/*.ts"
---

- Reutiliza los Page Objects y mantén cada escenario independiente.
- Prioriza roles accesibles y atributos estables `data-test` sobre selectores de estilo.
- Usa aserciones que esperan condiciones observables. Evita pausas fijas.
- Para ordenar, deriva el resultado del inventario previo, convierte los precios a número y arranca desde un orden distinto al esperado.
- Verifica integridad mediante los datos de cada producto y conserva las trazas de fallas.
