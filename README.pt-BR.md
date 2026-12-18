<h1 align="center">MakeMidas skills</h1>

<p align="center"><strong>Faça o Claude Code, Codex, Cursor, Gemini CLI ou OpenClaw criar anúncios UGC, fotos de produto, curtas, locuções e músicas com IA, salvando tudo como arquivos no seu projeto.</strong><br>
Quinze skills para agentes e um plugin que adiciona o <a href="https://makemidas.com/developers?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_pt-br">servidor MCP da MakeMidas</a>, com um único saldo de créditos da <a href="https://makemidas.com/?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_pt-br">MakeMidas</a>.</p>

<p align="center"><a href="README.md">English</a> · <a href="README.es.md">Español</a> · <strong>Português (Brasil)</strong></p>

<p align="center">
  <a href="https://makemidas.com/showcase/ugc-ad-mug-v2.mp4"><img src="https://makemidas.com/showcase/ugc-ad-mug-v2-poster.webp" width="260" alt="Uma jovem segura uma caneca térmica verde-sálvia diante da câmera do celular e fala sobre ela: um anúncio UGC vertical feito com MakeMidas"></a><br>
  <sub>Um anúncio UGC falado que um agente faz com <code>makemidas-image</code>, <code>makemidas-voiceover</code> e <code>makemidas-avatar</code>, por 56 créditos (cerca de US$ 0,45–0,56) em 13/12/2026. Clique para assistir.</sub>
</p>

> A lista completa de skills está no [README em inglês](README.md#the-skills). O site da MakeMidas está em inglês e chinês.

## Instalação

| Onde você trabalha | Comando |
|---|---|
| Claude Code (skills e servidor MCP) | `/plugin marketplace add makemidas-ai/skills`<br>`/plugin install makemidas@makemidas-skills` |
| Codex, Cursor, Gemini CLI e qualquer agente que leia skills | `npx skills add makemidas-ai/skills` |
| OpenClaw | [`makemidas` no ClawHub](https://clawhub.ai/hypercube67-formal/makemidas) |
| ChatGPT | [Plugin da MakeMidas para o ChatGPT](https://chatgpt.com/plugins/plugin_asdk_app_6aee9d8fc1ec81919f9929fcdf6f24b8) |
| Só o servidor MCP | `claude mcp add --transport http makemidas https://makemidas.com/api/mcp` |

As skills usam a [CLI da MakeMidas](https://github.com/makemidas-ai/cli): o agente instala ou roda com `npx` (Node.js 20 ou mais recente), e você faz login uma vez no navegador.

## Experimente estes pedidos

```text
Use a MakeMidas para criar um anúncio UGC vertical 9:16 do produto em ./mug.jpg: uma criadora jovem segura a caneca e diz uma frase sobre manter o café quente. Mostre o preço antes de gastar.
```

```text
Crie com a MakeMidas um conjunto de imagens para a Amazon de ./serum.png: imagem principal com fundo branco, uma foto lifestyle e um detalhe, todas no mesmo estilo.
```

## O que o agente faz e o que não faz

- **Orça antes de gastar.** Cada skill declara no front matter se gasta créditos (`metadata.cost-boundary`). As que gastam mandam o agente usar `makemidas estimate`, mostrar o preço e passar `--max-credits` quando você concorda; os projetos de curtas cobram cada etapa só pelo preço que você aprova.
- **Não paga duas vezes.** Toda requisição paga da CLI leva um `Idempotency-Key`, e as ferramentas MCP que gastam créditos aceitam um argumento `idempotency_key` com as mesmas regras: uma nova tentativa com a mesma chave devolve o que a primeira fez, sem cobrar de novo.
- **O que é gratuito roda no seu computador**: legendas, cortes e captura de quadros com FFmpeg e HyperFrames.
- **Precisa de uma conta.** O resto roda na MakeMidas e gasta seus créditos. Os pacotes começam em US$ 10 por 1.000 créditos ([preços](https://makemidas.com/pricing?utm_source=github&utm_medium=readme&utm_campaign=skills&utm_content=readme_pt-br)).

Quer prompts que já funcionam? Veja [awesome-product-photo-prompts](https://github.com/makemidas-ai/awesome-product-photo-prompts).

Licença: MIT
