# Swag Labs · Ordenamiento de inventario

Flujo UI con Playwright y TypeScript para la [historia de inventario](SwagLabs_Sorting_Inventory_User_Story.md). La estructura de Copilot sigue el proyecto de referencia del RAR.

## Ejecutar en Windows

Abre la carpeta del repositorio en VS Code. Con Node.js LTS instalado, ejecuta en PowerShell:

```powershell
npm.cmd ci
npx.cmd playwright install chromium
npm.cmd test
```

`npm.cmd run test:headed` muestra la ventana del navegador. Al terminar desde la terminal interactiva de VS Code se abre el informe HTML. Selecciona un caso para ver sus pasos y, si falló, la captura y la traza. Cierra el servidor con Ctrl+C. Desde Copilot o para volver a abrir el último informe, ejecuta `npm.cmd run report` en la terminal. El archivo queda en `playwright-report/index.html`. Playwright guarda capturas y trazas de fallas en `test-results`. Jira y GitHub Copilot son opcionales para ejecutar los cinco casos.

## Flujo en GitHub Copilot

1. Abre Copilot Chat en VS Code con tu sesión de GitHub.
2. Selecciona el agente **qa-inventory** o invoca **/validar-inventario** en el chat. Añade el enlace de la historia Jira si quieres consultarla.
3. El agente revisa la historia y el plan, comprueba la cobertura y ejecuta la suite. Aprueba la ejecución local cuando VS Code lo solicite.
4. Para explorar la UI desde Copilot, inicia `playwright-test` desde `.vscode/mcp.json`. Los agentes existentes de planificación, generación y diagnóstico también están disponibles.

| Archivo o carpeta | Función |
| --- | --- |
| `.github/copilot-instructions.md` | Contexto del repositorio y comandos |
| `.github/agents/qa-inventory.agent.md` | Agente principal de QA |
| `.github/skills/validar-inventario/SKILL.md` | Procedimiento reutilizable |
| `.github/instructions/e2e.instructions.md` | Convenciones de automatización |
| `.github/prompts/validar-inventario.prompt.md` | Comando para iniciar el flujo |
| [Plan](specs/inventory-sorting.md) | Casos y criterios cubiertos |
| `tests/` | Spec, Page Object y datos públicos |

## Configurar Jira Cloud

1. Si el equipo ya creó la historia, abre ese espacio Jira y copia su enlace. Si estás creando el espacio para el ejercicio, elige **Scrum → Usar plantilla → Gestionado por el equipo**. Puedes usar **Swag Labs QA** como nombre y **SWAG** como clave.
2. En ese espacio elige **Crear → Historia**. Usa el resumen **Sort Inventory Products by Name or Price**. Pega en la descripción la historia, la descripción funcional y los criterios del Markdown. Si el tipo **Historia** no aparece, revisa **Configuración del espacio → Tipos de trabajo**.
3. Abre la historia y copia su URL completa. Por ejemplo, `https://tu-equipo.atlassian.net/browse/SWAG-1` es un enlace de ejemplo.
4. Para que Copilot consulte Jira, abre `.vscode/mcp.json` y pulsa **Start** sobre `atlassian-jira`. También puedes usar **MCP: List Servers** en la paleta. Completa el inicio de sesión de Atlassian por OAuth cuando VS Code abra el navegador. Usa una cuenta con permiso para ver el ticket.
5. En Copilot ejecuta `/validar-inventario` seguido del enlace real. Pídele primero que lea el título y los criterios de la historia para verificar la conexión.

La URL completa identifica el sitio y la clave. La autenticación se completa en Atlassian. Consulta la [guía de creación de espacios](https://support.atlassian.com/jira-software-cloud/docs/create-a-new-project/) y la [guía de Atlassian MCP](https://support.atlassian.com/atlassian-ai-gateway/docs/get-started-with-the-atlassian-remote-mcp-server/).

## Usar el chat integrado de VS Code en Windows

Abre la carpeta inventory, entra en Copilot Chat y usa tu sesión de GitHub. Si el selector de modelos de tu cuenta ofrece Gemini, puedes elegirlo allí. Ejecuta /validar-inventario para revisar la historia y correr Playwright. Para leer SWAG-1 directamente desde Jira, inicia atlassian-jira en .vscode/mcp.json y completa la autorización de Atlassian.

Playwright también funciona desde la terminal con npm.cmd run test:headed. Google retiró el inicio de sesión personal de Gemini Code Assist y Gemini CLI el 18 de junio de 2026. Consulta la [nota de Google](https://developers.google.com/gemini-code-assist/docs/deprecations/code-assist-individuals?hl=es-419).
