<h1 align="center">MakeMidas skills</h1>

<p align="center"><strong>Haz que Claude Code, Codex, Cursor, Gemini CLI u OpenClaw creen anuncios UGC, fotos de producto, cortos, voces en off y música con IA, y los guarden como archivos en tu proyecto.</strong><br>
Quince skills para agentes y un plugin que añade el <a href="https://makemidas.com/developers?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_es">servidor MCP de MakeMidas</a>, con un único saldo de créditos de <a href="https://makemidas.com/?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_es">MakeMidas</a>.</p>

<p align="center"><a href="README.md">English</a> · <strong>Español</strong> · <a href="README.pt-BR.md">Português (Brasil)</a></p>

<p align="center">
  <a href="https://makemidas.com/showcase/ugc-ad-mug-v2.mp4"><img src="https://makemidas.com/showcase/ugc-ad-mug-v2-poster.webp" width="260" alt="Una joven sostiene un termo verde salvia frente a la cámara del teléfono y habla de él: un anuncio UGC vertical hecho con MakeMidas"></a><br>
  <sub>Un anuncio UGC hablado que un agente puede hacer con <code>makemidas-image</code>, <code>makemidas-voiceover</code> y <code>makemidas-avatar</code>, por 56 créditos (unos 0,45–0,56 US$) el 13-12-2026. Clic para verlo.</sub>
</p>

> La lista completa de skills está en el [README en inglés](README.md#the-skills). La web de MakeMidas está en inglés y chino.

## Instalación

| Dónde trabajas | Comando |
|---|---|
| Claude Code (skills y servidor MCP) | `/plugin marketplace add makemidas-ai/skills`<br>`/plugin install makemidas@makemidas-skills` |
| Codex, Cursor, Gemini CLI y cualquier agente que lea skills | `npx skills add makemidas-ai/skills` |
| OpenClaw | [`makemidas` en ClawHub](https://clawhub.ai/hypercube67-formal/makemidas) |
| ChatGPT | [Plugin de MakeMidas para ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6aee9d8fc1ec81919f9929fcdf6f24b8) |
| Solo el servidor MCP | `claude mcp add --transport http makemidas https://makemidas.com/api/mcp` |

Las skills usan la [CLI de MakeMidas](https://github.com/makemidas-ai/cli): el agente la instala o la ejecuta con `npx` (Node.js 20 o superior), y tú inicias sesión una vez en el navegador.

## Prueba con estos pedidos

```text
Usa MakeMidas para crear un anuncio UGC vertical 9:16 del producto en ./mug.jpg: una creadora joven lo sostiene y dice una frase sobre cómo mantiene el café caliente. Muéstrame el precio antes de gastar.
```

```text
Crea con MakeMidas un set de imágenes para Amazon de ./serum.png: imagen principal con fondo blanco, una foto de estilo de vida y un detalle, todas con el mismo estilo.
```

## Qué hará el agente y qué no

- **Cotiza antes de gastar.** Cada skill declara en su front matter si gasta créditos (`metadata.cost-boundary`). Las que gastan le indican al agente usar `makemidas estimate`, mostrarte el precio y pasar `--max-credits` cuando aceptas; los proyectos de cortos cobran cada etapa solo al precio que apruebas.
- **No paga dos veces.** Cada petición de pago de la CLI lleva un `Idempotency-Key`, y las herramientas MCP que gastan créditos aceptan un argumento `idempotency_key` con las mismas reglas: un reintento con la misma clave devuelve lo que hizo el primero, sin volver a cobrar.
- **Lo gratuito se hace en tu equipo**: subtítulos, cortes y capturas de fotogramas con FFmpeg y HyperFrames.
- **Necesita una cuenta.** Lo demás corre en MakeMidas y gasta tus créditos. Los paquetes empiezan en 10 US$ por 1.000 créditos ([precios](https://makemidas.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_es)).

¿Buscas prompts que ya funcionan? Mira [awesome-product-photo-prompts](https://github.com/makemidas-ai/awesome-product-photo-prompts).

Licencia: MIT
