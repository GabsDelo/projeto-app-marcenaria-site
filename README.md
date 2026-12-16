# Site institucional e ferramenta web — POAM (nome provisório)

Esta cópia pública reúne duas áreas estáticas e responsivas, publicadas juntas pelo GitHub Pages:

- **Site institucional (`index.html`)**: apresenta o projeto, o plugin de SketchUp, os downloads e os canais de contato. O botão **Abrir ferramenta web** leva para `web/`.
- **Ferramenta web (`web/index.html`)**: ambiente de uso prático com as ferramentas do plugin no navegador — catálogo, peças, biblioteca, listas de corte e materiais, orçamento e laboratório de custos. Importa o modelo JSON exportado pelo plugin (`poam-modelo` v1), exibe as peças em um visualizador 3D offline e preenche automaticamente a aba **Peças**. Os dados e o modelo importado ficam salvos no `localStorage` do navegador e podem ser exportados/importados em JSON. A leitura direta de modelos `.skp` e a verificação da seleção continuam exclusivas da extensão do SketchUp.

Esta cópia pública serve para demonstração e distribuição do pacote instalável `.rbz`; não contém o código-fonte do app ou do plugin.

## Testar localmente

Abra `index.html` no navegador ou rode um servidor estático a partir desta pasta:

```powershell
python -m http.server 5500
```

Depois acesse `http://localhost:5500` (site institucional) e `http://localhost:5500/web/` (ferramenta web).

## Configurar antes de publicar

Edite `site-config.js` para manter os canais oficiais. O `email` já está configurado com `Delorenzo01@outlook.com`; `youtubeUrl`, `instagramUrl` e `discordUrl` seguem vazios até que os endereços oficiais existam. `appUrl` já aponta para `web/`, o caminho relativo da ferramenta web publicada junto com o site; mantenha o link relativo para funcionar em qualquer domínio ou subpasta, ou troque por uma URL absoluta se a ferramenta web for publicada separadamente. Não use `localhost` em produção. `repositoryUrl` leva ao repositório público desta demonstração; o código-fonte completo continua no repositório privado do projeto principal.

O nome POAM aparece como provisório e pode ser alterado no título, cabeçalho e rodapé do `index.html` após a decisão da marca.

## Download

O pacote `plugin-marcenaria-sketchup-0.6.0.rbz` é a distribuição pública do artefato 0.6.0. Ao gerar uma versão nova do plugin, atualize também o pacote, o nome do arquivo no `index.html` e o link de download.

## Conteúdo e limites

As descrições do plugin refletem o README da extensão: leitura e verificação de placas, árvore expansível de grupos/componentes, visualização 3D, biblioteca local, listas de corte e materiais, estimativa de custos, exportação CSV/JSON e exportação do modelo em JSON leve para a ferramenta web. A página informa que não há otimização de chapas e que a estimativa precisa de validação profissional. A ferramenta web é identificada como uso prático no navegador, com dados locais, visualizador 3D do modelo importado e leitura direta de `.skp` restrita à extensão do SketchUp.

O e-mail de contato já está ativo e aponta para `Delorenzo01@outlook.com`. Os links sociais permanecem sem destino até que os endereços oficiais sejam preenchidos em `site-config.js`; nenhum contato fictício é incluído.
