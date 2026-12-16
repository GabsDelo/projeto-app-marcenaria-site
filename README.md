# Site institucional, ferramenta web e documentação — POAM (nome provisório)

Esta cópia pública reúne o site do projeto e seus recursos estáticos, publicados juntos pelo GitHub Pages:

- **Site institucional (`index.html`)**: apresenta o projeto, o plugin de SketchUp, a solicitação de acesso, a seção **Documentos** e os canais de contato. O botão **Abrir ferramenta web** leva para `web/`.
- **Ferramenta web (`web/index.html`)**: ambiente de uso prático com as ferramentas do plugin no navegador — catálogo, peças, biblioteca, listas de corte e materiais, orçamento e laboratório de custos. Importa o modelo JSON exportado pelo plugin (`poam-modelo` v1), exibe as peças e grupos em um visualizador 3D online (WebGL com alternativa automática em Canvas 2D) e preenche automaticamente a aba **Peças**. Também importa diretamente arquivos `.skp`, `.dxf` (ASCII), `.obj`, `.stl` (ASCII ou binário), `.gltf` e `.glb` para visualização em 3D, com modos sólido e aramado; `.dwg` e `.cad` exibem orientação para exportar em DXF. Os dados e o modelo importado ficam salvos no `localStorage` do navegador e podem ser exportados/importados em JSON. A importação direta serve para conferência visual e não classifica placas nem preenche a lista de peças; a leitura do modelo aberto e a verificação da seleção continuam exclusivas da extensão do SketchUp. A leitura de `.skp` no navegador usa o OpenSKP 1.9.0 vendorizado em `web/vendor/` (licença MIT em `web/vendor/LICENSE-openskp.txt`), sem CDN.
- **Manual web (`manual/index.html`)**: manual de uso completo, com sumário, tabelas, checklist e links para as versões em PDF e DOCX.
- **Documentos (`docs/`)**: artigo científico em formato ABNT (`artigo-plugin-sketchup-abnt.pdf` e `.docx`) e manual de uso (`manual-de-uso.pdf` e `.docx`).

Esta cópia pública serve para demonstração. O plugin está em desenvolvimento e não há download direto do `.rbz` no site. A página [`solicitar/`](https://gabsdelo.github.io/projeto-app-marcenaria-site/solicitar/) prepara um e-mail no aplicativo do visitante; ele revisa e envia a solicitação manualmente. Disponibilidade, valor, pagamento e licença são combinados por e-mail; após o pagamento acordado, o plugin e as instruções são enviados por e-mail. O site é 100% estático, sem checkout, backend, coleta ou armazenamento de cadastros. O repositório público não contém o código-fonte do app ou do plugin.

## Testar localmente

Abra `index.html` no navegador ou rode um servidor estático a partir desta pasta:

```powershell
python -m http.server 5500
```

Depois acesse `http://localhost:5500` (site institucional), `http://localhost:5500/web/` (ferramenta web) e `http://localhost:5500/manual/` (manual web).

## Configurar antes de publicar

Edite `site-config.js` para manter os canais oficiais. O `email` já está configurado com `Delorenzo01@outlook.com`; `youtubeUrl`, `instagramUrl` e `discordUrl` seguem vazios até que os endereços oficiais existam. `appUrl` já aponta para `web/`, o caminho relativo da ferramenta web publicada junto com o site; mantenha o link relativo para funcionar em qualquer domínio ou subpasta, ou troque por uma URL absoluta se a ferramenta web for publicada separadamente. Não use `localhost` em produção. `repositoryUrl` leva ao repositório público desta demonstração; o código-fonte completo continua no repositório privado do projeto principal.

O nome POAM aparece como provisório e pode ser alterado no título, cabeçalho e rodapé do `index.html` após a decisão da marca.

## Solicitação e documentação

O plugin permanece em desenvolvimento. Não publique arquivos `.rbz` no GitHub Pages nem mantenha links de download direto no site. O acesso deve ser solicitado pela página e combinado por e-mail. O site não processa pagamentos; o valor e as condições são informados antes da compra.

Os documentos ficam em `docs/` (artigo em ABNT e manual de uso, em PDF e DOCX) e o manual também pode ser lido online em `manual/`. O manual em PDF/DOCX e o artigo são gerados no repositório principal do projeto e copiados para esta cópia pública.

## Conteúdo e limites

As descrições do plugin refletem o README da extensão: leitura e verificação de placas, árvore expansível de grupos/componentes, visualização 3D com WebGL e alternativa em Canvas 2D, biblioteca local, listas de corte e materiais, estimativa de custos, exportação CSV/JSON e exportação do modelo em JSON leve para a ferramenta web. A página informa que não há otimização de chapas e que a estimativa precisa de validação profissional. A ferramenta web é identificada como uso prático no navegador, com dados locais, visualizador 3D do modelo importado e importação direta de `.skp`, `.dxf`, `.obj`, `.stl`, `.gltf` e `.glb` para conferência visual; `.dwg` e `.cad` recebem orientação para exportar em DXF. A leitura do modelo aberto e a verificação da seleção permanecem exclusivas da extensão do SketchUp.

O e-mail de contato já está ativo e aponta para `Delorenzo01@outlook.com`. Os links sociais permanecem sem destino até que os endereços oficiais sejam preenchidos em `site-config.js`; nenhum contato fictício é incluído. O Discord oficial, quando existir, será operado apenas por bot oficial com token em variável de ambiente, nunca por self-bot.
