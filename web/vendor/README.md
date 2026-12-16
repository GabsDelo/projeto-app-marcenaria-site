# Bibliotecas de terceiros da ferramenta web

## openskp 1.9.0

- **Origem:** pacote npm [`openskp`](https://www.npmjs.com/package/openskp) 1.9.0 (https://github.com/ahsanmehmood/openskp).
- **Licença:** MIT — texto em `LICENSE-openskp.txt` (Copyright © 2024-2026 Ahsan Mehmood).
- **Arquivo:** `openskp.bundle.js` (IIFE global `OpenSkp`, minificado, alvo es2020).
- **Como foi gerado:** a partir de `node_modules/openskp/dist/index.mjs` com esbuild:
  `npx esbuild node_modules/openskp/dist/index.mjs --bundle --format=iife --global-name=OpenSkp --minify --target=es2020 --outfile=openskp.bundle.js`
- **Uso nesta ferramenta:** carregado sob demanda (somente quando o usuário importa um arquivo `.skp`) por `ui/importers.js`. Expõe `OpenSkp.SkpFile.fromBuffer(arrayBuffer)` e `skp.buildScene()`, usados para extrair malhas triangulares, materiais e curvas do arquivo `.skp` diretamente no navegador, sem servidor.
- **Observação:** o pacote não é incluído no RBZ do plugin SketchUp; é vendorizado apenas no site/ferramenta web estática.

O script `scripts/build-web-app.mjs` copia esta pasta para `web/vendor/` ao gerar a ferramenta web.
