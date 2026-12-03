# Site de apresentação — POAM (nome provisório)

Site estático e responsivo para apresentar a extensão independente do SketchUp e a plataforma web MarcenariaPRO em desenvolvimento. Esta cópia pública serve apenas para demonstração e distribuição do pacote instalável `.rbz`; não contém o código-fonte do app ou do plugin.

## Testar localmente

Abra `index.html` no navegador ou rode um servidor estático a partir desta pasta:

```powershell
python -m http.server 5500
```

Depois acesse `http://localhost:5500`.

## Configurar antes de publicar

Edite `site-config.js` e preencha `email`, `youtubeUrl`, `instagramUrl` e `discordUrl` com os canais oficiais. `appUrl` deve receber a URL publicada da plataforma quando ela existir. Para testar o protótipo local, use temporariamente `http://localhost:5173`; não publique um link `localhost`, pois ele apontaria para o computador de cada visitante. `repositoryUrl` aponta para o código do MarcenariaPRO na branch de desenvolvimento do GitHub, que atualmente pode exigir acesso autorizado.

O nome POAM aparece como provisório e pode ser alterado no título, cabeçalho e rodapé do `index.html` após a decisão da marca.

## Download

O pacote `downloads/plugin-marcenaria-sketchup-0.4.0.rbz` é a distribuição pública do artefato 0.4.0. Ao gerar uma versão nova do plugin, atualize também o pacote e a versão exibida na página.

## Conteúdo e limites

As descrições do plugin refletem o README da extensão: leitura e verificação de placas, biblioteca local, listas de corte e materiais, estimativa de custos e exportação CSV/JSON. A página informa que não há otimização de chapas e que a estimativa precisa de validação profissional. A plataforma web é identificada como protótipo em desenvolvimento.

Links sociais e e-mail ficam sem destino até que os endereços oficiais sejam preenchidos em `site-config.js`; nenhum contato fictício é incluído.
