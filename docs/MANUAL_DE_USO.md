# Manual de Uso — Plugin de Marcenaria para SketchUp e Ferramenta Web

**POAM (nome provisório) · Versão 0.8.0 · Dezembro de 2026**

Site oficial: https://gabsdelo.github.io/projeto-app-marcenaria-site/  
Ferramenta web: https://gabsdelo.github.io/projeto-app-marcenaria-site/web/  
Contato: Delorenzo01@outlook.com

## Sobre este manual

Este manual explica como instalar, operar e interpretar os resultados do plugin **Marcenaria SketchUp** (versão 0.8.0) e da ferramenta web estática que o acompanha. Ele foi escrito para arquitetos, engenheiros, marceneiros e estudantes que já modelam móveis no SketchUp e desejam conferir medidas, organizar peças, montar listas de materiais e estimar custos sem sair do fluxo de trabalho.

O guia está organizado em três partes:

1. **Plugin no SketchUp** — instalação, leitura do modelo, verificação da seleção, catálogo, peças, biblioteca, lista de materiais, orçamento e simulação de custos.
2. **Ferramenta web** — uso no navegador, importação direta de modelos 3D, visualizador 3D, persistência local e backup.
3. **Referência** — contrato do arquivo `poam-modelo`, perguntas frequentes, solução de problemas e limitações.

> **Aviso importante:** o plugin e a ferramenta web produzem estimativas e conferências técnicas. As medidas inferidas e os custos calculados precisam de validação profissional. O sistema não substitui a conferência do projeto, a cotação de fornecedores nem o planejamento de produção.

### Documentos relacionados

- Artigo científico em formato ABNT: [`docs/artigo/artigo-plugin-sketchup-abnt.pdf`](../artigo/artigo-plugin-sketchup-abnt.pdf) (versão editável em [`docs/artigo/artigo-plugin-sketchup-abnt.docx`](../artigo/artigo-plugin-sketchup-abnt.docx)); no site público: [PDF](https://gabsdelo.github.io/projeto-app-marcenaria-site/docs/artigo-plugin-sketchup-abnt.pdf) e [DOCX](https://gabsdelo.github.io/projeto-app-marcenaria-site/docs/artigo-plugin-sketchup-abnt.docx).
- Este manual em PDF: [`docs/manual/manual-de-uso.pdf`](manual-de-uso.pdf) e em DOCX: [`docs/manual/manual-de-uso.docx`](manual-de-uso.docx).
- Manual resumido da extensão: [`plugins/sketchup-marcenaria/README.md`](../../plugins/sketchup-marcenaria/README.md).
- Arquitetura técnica: [`plugins/sketchup-marcenaria/ARCHITECTURE.md`](../../plugins/sketchup-marcenaria/ARCHITECTURE.md).
- Histórico de versões: [`plugins/sketchup-marcenaria/CHANGELOG.md`](../../plugins/sketchup-marcenaria/CHANGELOG.md).
- Documentação do site: [`apps/site/README.md`](../../apps/site/README.md).

## 1. Visão geral

O plugin para SketchUp lê grupos e componentes do modelo aberto **sem alterar a geometria**, identifica placas de marcenaria, verifica a seleção e oferece seis abas de trabalho:

1. **Importar** — leitura do modelo, árvore de grupos/componentes, visualização 3D, verificação da seleção, importação de placas para a lista e exportação do modelo em JSON.
2. **Catálogo** — cadastro de chapas, ferragens e materiais com preço e densidade.
3. **Peças** — lista editável, instâncias do modelo e biblioteca local.
4. **Lista de materiais** — componentes individuais do modelo e nomes de exibição editáveis.
5. **Orçamento** — custos por material e parâmetros financeiros.
6. **Simulação & Total** — total atual e simulação sem alterar os dados salvos.

A **ferramenta web** fica em `web/` no site do projeto e funciona inteiramente no navegador, sem servidor de aplicação. Ela reúne as mesmas ferramentas de catálogo, peças, biblioteca, lista de materiais, orçamento e simulação de custos, abre na aba **Importar**, importa o pacote JSON exportado pelo plugin (`poam-modelo` v1) e também importa diretamente arquivos 3D (`.skp`, `.dxf`, `.obj`, `.stl`, `.gltf` e `.glb`) para visualização no visualizador 3D.

| Recurso | Plugin no SketchUp | Ferramenta web |
| --- | --- | --- |
| Lê o modelo aberto e a seleção | Sim | Não (exclusivo do plugin) |
| Árvore de grupos/componentes | Sim | Somente via `poam-modelo` |
| Importa `poam-modelo` v1 e preenche Peças | Exporta | Sim |
| Importa `.skp`, `.dxf`, `.obj`, `.stl`, `.gltf`, `.glb` | Não | Sim, para visualização 3D |
| Visualizador 3D | Sim (WebGL, fallback Canvas 2D) | Sim (WebGL, fallback Canvas 2D) |
| Catálogo, peças, biblioteca, lista de materiais, orçamento e simulação de custos | Sim | Sim |
| Persistência | Preferências locais do SketchUp | `localStorage` do navegador |
| Backup JSON dos dados | Sim | Sim |
| Exportação CSV | Sim | Sim (baixada pelo navegador) |

### O que o plugin não faz

- Não altera o modelo, não move, não apaga e não cria geometria no SketchUp.
- Não faz otimização de chapas nem plano de corte.
- Não calcula impostos ou frete.
- Não sincroniza dados com a nuvem nem com o backend do app principal.
- Não renderiza texturas ou superfícies curvas: no plugin, o visualizador representa placas e grupos por caixas orientadas; na ferramenta web, arquivos 3D importados diretamente aparecem como malhas trianguladas e linhas.

## 2. Requisitos e instalação

### 2.1 Requisitos

- **SketchUp 2026** no Windows (versão validada). Outras versões do SketchUp não foram validadas nesta etapa.
- Interface HTML5 com WebGL habilitado. Se o WebGL não estiver disponível, o visualizador 3D usa automaticamente o modo Canvas 2D.
- Para a ferramenta web: navegador moderno com JavaScript habilitado e armazenamento local (`localStorage`) permitido. Chrome, Edge e Firefox atualizados são recomendados.
- Para gerar o pacote RBZ ou rodar os testes: Ruby 3.2 ou superior. Para regerar a ferramenta web: Node.js 24 ou superior.

### 2.2 Solicitar acesso e instalar o plugin pelo pacote RBZ

O plugin está em desenvolvimento e não tem download direto no site. Para manifestar interesse, acesse [Solicitar acesso](https://gabsdelo.github.io/projeto-app-marcenaria-site/solicitar/), preencha o formulário e confirme o consentimento. A página é estática: ela apenas prepara um e-mail no aplicativo configurado no seu dispositivo. Revise os dados e envie a mensagem manualmente; o site não transmite nem armazena o cadastro.

Disponibilidade, valor, forma de pagamento, licença e suporte são combinados por e-mail. Depois do pagamento acordado, o pacote RBZ e as instruções são enviados ao e-mail informado. O site não processa pagamento nem faz checkout. Para desenvolvimento e testes locais, gere o pacote com `ruby scripts/build_rbz.rb` na pasta `plugins/sketchup-marcenaria/`.

Após receber o arquivo RBZ por e-mail:

1. Salve o anexo `plugin-marcenaria-sketchup-0.8.0.rbz` em uma pasta local.
2. Feche o SketchUp, se estiver aberto.
3. Abra o SketchUp e vá em **Janela → Gerenciador de Extensões**.
4. Clique em **Instalar Extensão**.
5. Selecione o arquivo `plugin-marcenaria-sketchup-0.8.0.rbz` e confirme.
6. Reinicie o SketchUp para garantir o carregamento completo.
7. Abra **Extensões → Marcenaria — Abrir ferramentas**. A janela do plugin será exibida.

### 2.3 Instalação para desenvolvimento

Copie os itens abaixo para a pasta `Plugins` da versão do SketchUp (por exemplo, `C:\Users\<usuário>\AppData\Roaming\SketchUp\SketchUp 2026\SketchUp\Plugins`):

```text
marcenaria_sketchup.rb
marcenaria_sketchup/
```

No Windows, o script `scripts/install_dev.ps1` faz a cópia e cria backup da instalação anterior:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/install_dev.ps1 -SketchUpVersion 2026
```

### 2.4 Atualização e desinstalação

- **Atualizar:** instale o RBZ da versão nova pelo Gerenciador de Extensões, reinicie o SketchUp e confira a versão no canto superior da janela do plugin (`v0.8.0`). Os dados locais (catálogo, peças, biblioteca e parâmetros) permanecem nas preferências do SketchUp.
- **Desinstalar:** no Gerenciador de Extensões, localize **Marcenaria SketchUp** e desinstale. Para remover também os dados locais, apague as preferências da extensão no SketchUp (chave `GabsDelo.MarcenariaSketchUp`).

### 2.5 Onde ficam os dados

No plugin, catálogo, peças, biblioteca e parâmetros de custo ficam nas **preferências locais do SketchUp** (chave `GabsDelo.MarcenariaSketchUp`, schema 2). Na ferramenta web, esses dados e o último modelo importado ficam no `localStorage` do navegador (chave `poam-ferramenta-web-v1`). Em nenhum dos dois casos os arquivos do usuário são modificados ou enviados para servidores.

## 3. Primeiros passos

Fluxo recomendado em dez passos:

1. Abra o modelo do móvel ou do ambiente no SketchUp.
2. Abra **Extensões → Marcenaria — Abrir ferramentas**.
3. Na aba **Importar**, ajuste as opções de leitura e clique em **Ler modelo**.
4. Confira as métricas e a árvore de grupos/componentes; use o visualizador 3D para revisar as posições.
5. Se quiser conferir um item específico, selecione-o no SketchUp e clique em **Verificar seleção**.
6. Clique em **Importar placas para a lista** (ou use **Adicionar selecionados** para apenas os itens verificados).
7. Na aba **Catálogo**, ajuste materiais, preços por m² e densidades.
8. Na aba **Peças**, revise quantidade, material e fita de borda e, se desejar, acrescente peças manuais ou da biblioteca local.
9. Confira **Lista de materiais**, **Orçamento** e **Simulação & Total**; exporte os CSVs necessários.
10. Para usar a ferramenta web, clique em **Exportar modelo (.json)** na aba **Importar** e abra o arquivo em **Importar modelo 3D** na ferramenta web.

## 4. Aba Importar

A aba **Importar** reúne a leitura do modelo, a visualização 3D, a verificação da seleção e a importação/exportação do modelo.

### 4.1 Opções de leitura

Antes de clicar em **Ler modelo**, configure os campos do cartão de opções:

| Opção | Padrão | Efeito |
| --- | --- | --- |
| Incluir componentes aninhados | Marcado | Percorre grupos e componentes dentro de outros grupos/componentes. Desmarque para ler apenas o primeiro nível. |
| Somente entidades visíveis | Marcado | Ignora grupos/componentes ocultos no SketchUp. Desmarque para incluí-los. |
| Profundidade máxima | 6 | Limite de níveis da árvore (1 a 8). O scanner usa no máximo 8 níveis. |
| Espessura máx. de placa (mm) | 50 | Placas mais espessas que esse limite deixam de ser tratadas como placa e passam a ser contabilizadas como estruturas. Aceita valores de 1 a 200 mm. |

Clique em **Ler modelo**. A leitura roda em modo somente consulta e não altera o modelo. O botão **Abrir .skp** (exclusivo do plugin) permite abrir outro arquivo `.skp` no SketchUp; depois de abrir, clique em **Ler modelo** para atualizar a leitura.

### 4.2 Métricas exibidas

Após a leitura, os cartões mostram:

- **Modelo** — nome do modelo e arquivo lido.
- **Placas detectadas** — quantidade de placas e total de itens lidos.
- **Estruturas** — contêineres percorridos que não são placas.
- **Grupos** — quantidade de grupos/componentes na árvore.
- **Ignorados** — blocos maciços descartados; abaixo aparece o aviso de leitura truncada quando o limite é atingido.
- **Geometria 3D** — no plugin, indica caixas 3D; em modelos 3D importados na ferramenta web, indica a quantidade de triângulos e de malhas/linhas.

### 4.3 Árvore de grupos e lista de peças

O cartão **Peças encontradas** tem duas visões, alternáveis no seletor **Grupos / Lista**:

- **Grupos** — árvore expansível com grupos e componentes (nome, tipo, envelope em milímetros, material, tag e filhos). Clique no nome de um grupo para abrir ou fechar e destacá-lo no visualizador 3D; clique em uma peça para destacá-la. Use **Expandir tudo** e **Recolher tudo** para controlar a árvore.
- **Lista** — tabela plana com todos os itens lidos, incluindo as placas, com medidas em milímetros, material, tag e situação; clique em uma peça para destacá-la no visualizador 3D.

O botão **Importar placas para a lista** leva as placas identificadas para a aba **Peças**, substituindo apenas as peças de origem SketchUp e preservando as peças manuais.

### 4.4 Visualização 3D

O cartão **Visualização 3D**, recolhido por padrão, exibe o modelo em milímetros ao ser aberto, usando WebGL quando disponível e Canvas 2D como alternativa automática.

**Controles:**

| Ação | Como fazer |
| --- | --- |
| Girar (órbita) | Arraste com o botão esquerdo do mouse ou com um dedo. |
| Aproximar/afastar (zoom) | Use a roda do mouse ou o gesto de pinça em tela sensível ao toque. |
| Mover (pan) | Arraste com o botão direito, botão do meio ou segurando Shift. |
| Recentralizar | Clique duas vezes no visualizador ou use o botão **Recentralizar**. |
| Alternar exibição | Use **Sólido** ou **Aramado** no seletor de modo. |
| Ocultar/mostrar grupos | Use o botão **Ocultar grupos** / **Mostrar grupos**. |

A legenda no canto inferior indica materiais/malhas e cores. No plugin, cada placa e grupo é desenhado pela caixa orientada do envelope; na ferramenta web, arquivos 3D importados diretamente são desenhados com malhas trianguladas, cores de material e linhas.

### 4.5 Exportar modelo (.json)

O botão **Exportar modelo (.json)** relê o modelo ativo com as opções atuais (sem alterá-lo) e salva um pacote `poam-modelo` v1 com metadados, estatísticas, caixa global, grupos e peças em milímetros. Esse é o arquivo indicado para levar o modelo do SketchUp para a ferramenta web, onde preenche automaticamente a aba **Peças** e alimenta o visualizador 3D.

Esse arquivo é diferente do **Exportar dados (.json)** da aba **Catálogo**: o JSON de dados guarda catálogo, peças, biblioteca e parâmetros de custo; o JSON de modelo guarda o modelo lido. Para backup dos seus dados de trabalho, use o JSON de dados.

### 4.6 Seleção no SketchUp (exclusivo do plugin)

O cartão **Seleção no SketchUp** permite conferir apenas os grupos/componentes selecionados:

1. No SketchUp, selecione os grupos ou componentes desejados.
2. Clique em **Verificar seleção**.
3. Confira as métricas e a tabela: medidas, material, tag, componentes filhos e alertas de consistência.
4. Use **Adicionar selecionados** para levar as placas verificadas à lista de peças sem substituir as demais.

A verificação também não altera o modelo.

## 5. Critério de leitura e classificação

O scanner percorre grupos e componentes e classifica cada entidade:

- **Placa:** o menor lado do envelope é tratado como espessura. Ele deve ser menor ou igual à espessura máxima (padrão 50 mm), corresponder a no máximo 40% do lado intermediário e manter proporção mínima de 2,5 vezes em relação ao lado intermediário. Atendidas as condições, a entidade vira placa e pode entrar na lista de peças.
- **Estrutura (contêiner):** entidade com filhos que não se qualifica como placa. É contabilizada em **Estruturas**, aparece na árvore e é percorrida em busca de placas internas; não entra no orçamento.
- **Ignorado (bloco maciço):** entidade sem filhos que não atende à proporção de placa (por exemplo, cubos e blocos). É contabilizada em **Ignorados** e descartada.

Regras adicionais:

- Placas com filhos (por exemplo, uma porta com puxador) são mantidas como placa e não são percorridas.
- As medidas locais vêm do envelope da definição, escaladas pelos eixos da transformação; as posições são calculadas em coordenadas de mundo (mm), compondo transformações aninhadas.
- Cada peça e grupo recebe uma caixa orientada (`min`, `max`, `centro`, `tamanho` e matriz ortonormal de eixos) usada pelo visualizador 3D.
- O scanner tem limite de segurança de 5.000 itens e profundidade máxima de 8 níveis. Ao atingir o limite, a leitura é marcada como truncada.

Se o seu móvel tiver placas grossas (por exemplo, tampos de 60 mm), aumente **Espessura máx. de placa (mm)** antes de ler o modelo. Se as placas forem modeladas como grupos com muitos filhos ou com geometria fora do padrão, pode ser necessário ajustar a modelagem ou editar as peças manualmente.

## 6. Aba Catálogo

A aba **Catálogo** cadastra os materiais usados nos cálculos. Para adicionar um item, preencha o formulário e clique em **Adicionar material**:

| Campo | Descrição |
| --- | --- |
| Nome | Nome do material (ex.: `MDF Carvalho 18 mm`). |
| Tipo | `Chapa`, `Ferragem` ou `Material`. |
| Espessura (mm) | Espessura da chapa; usada para agrupar a lista de materiais e estimar peso. |
| Preço por m² (R$) | Preço do metro quadrado, usado no custo das chapas. |
| Unidade | `m²`, `m` ou `un`, conforme o tipo de item. |
| Preço unitário (R$) | Preço por unidade/metro para itens que não usam m². |
| Densidade (kg/m³) | Densidade do material, usada no peso estimado das peças e da lista de materiais (ex.: 700 kg/m³ para MDF). |

Os itens cadastrados aparecem na tabela abaixo do formulário e podem ser editados ou removidos. O preço de cada material do catálogo é usado no orçamento; o campo **Preço base (R$/m²) sem catálogo** (na aba **Orçamento**) serve apenas como fallback para peças sem material de catálogo.

## 7. Aba Peças

A aba **Peças** reúne a lista de peças e a biblioteca local.

### 7.1 Lista de peças

As peças podem ter duas origens: **SketchUp** (importadas do modelo) ou **Manual** (cadastradas ou vindas da biblioteca). Para cadastrar uma peça manualmente, preencha:

- **Nome** — identificação da peça (ex.: `Lateral esquerda`).
- **Material** — item do catálogo.
- **Comprimento (mm)** e **Largura (mm)** — formam a face da placa. O comprimento é o maior lado da face.
- **Espessura (mm)** — lado menor da placa.
- **Quantidade** — número de peças iguais.
- **Fita de borda** — `4 lados`, `2 lados (comprimento)`, `2 lados (largura)`, `1 lado (comprimento)`, `1 lado (largura)` ou `Sem fita`.
- **Observação** — texto livre opcional.

Clique em **Adicionar peça** para incluir. Na tabela, ajuste quantidade, material e fita ou remova itens. **Importar do modelo** refaz a importação das placas lidas (substituindo apenas peças de origem SketchUp); **Limpar peças** remove as peças da lista.

### 7.2 Biblioteca local de peças prontas

A biblioteca guarda peças recorrentes com nome, material, comprimento, largura, espessura, quantidade e fita. Preencha o formulário e clique em **Salvar na biblioteca**. Na tabela, use a ação de adicionar para incluir uma cópia da peça na lista de peças sem alterar o modelo do SketchUp. Peças equivalentes já presentes na lista têm a quantidade somada. A biblioteca fica salva nas preferências locais e acompanha o JSON de dados.

## 8. Aba Lista de materiais

A lista mostra somente os componentes do modelo lido, com grupo de origem, material, espessura, quantidade e dimensões. Cada instância ocupa uma linha. Edite o nome da peça ou o material de exibição e saia do campo para salvar. O material pode ser escolhido no catálogo ou digitado livremente. Os nomes são usados no CSV e na exportação do modelo JSON, sem alterar entidades ou materiais no SketchUp.

A visualização 3D é opcional: abra o cartão **Visualização 3D** quando precisar. Na aba **Importar**, selecione um grupo ou uma peça para destacá-lo no visualizador. Arquivos 3D diretos podem conter apenas malhas; use o JSON do plugin para obter a classificação de placas.

## 9. Aba Orçamento

Na aba **Orçamento**, ajuste os parâmetros e clique em **Salvar parâmetros**. O preço de cada material vem do catálogo. Para itens sem material cadastrado, é usado o preço base.

| Parâmetro | Efeito |
| --- | --- |
| Preço base (R$/m²) sem catálogo | Alternativa para peças sem material cadastrado. |
| Fita de borda (R$/m) | Multiplica os metros de fita calculados pelas peças. |
| Ferragens (R$) | Valor global somado ao custo. |
| Perda de chapa (%) | Percentual sobre o custo de material. |
| Mão de obra (%) | Percentual aplicado ao subtotal. |
| Margem (%) | Percentual aplicado ao custo com mão de obra. |

Use **Exportar CSV** para baixar os custos por material e os demais valores. A estimativa não inclui impostos nem frete e não substitui cotação ou validação técnica.

## 10. Aba Simulação & Total

O resumo mostra material, perda, fita, ferragens, mão de obra, margem e total atual. Ajuste os preços e parâmetros do cenário e clique em **Calcular cenário** para comparar sem alterar o orçamento salvo. **Restaurar valores atuais** descarta o cenário; **Aplicar ao catálogo** salva os preços e parâmetros simulados.

## 11. Catálogo e dados locais

Ao ler um modelo, materiais encontrados são incluídos no catálogo com preço inicial zero, se ainda não existirem. Ajuste os preços na tabela. Para materiais externos, cole nomes por linha ou um array JSON com nome, espessura e preco_m2 no formulário de importação. Em **Catálogo → Dados locais**, exporte ou importe backups JSON. O JSON de modelo poam-modelo deve ser aberto em **Importar modelo 3D**.

## 12. Exportações e backup

| Arquivo | Onde gerar | Conteúdo |
| --- | --- | --- |
| Lista de materiais (`.csv`) | Aba **Lista de materiais** | Componentes, grupos, nomes de exibição e medidas. |
| Orçamento (`.csv`) | Aba **Orçamento** | Material, perda, fita, ferragens, mão de obra, margem e total. |
| Dados (`.json`) | **Catálogo → Dados locais** | Catálogo, peças, biblioteca, parâmetros e, na web, o modelo importado. |
| Modelo (`.json`, `poam-modelo` v1) | **Importar → Exportar modelo (.json)** | Modelo lido: grupos, peças, malhas/linhas quando houver, caixa global e estatísticas. |

Para trocar de computador no plugin, exporte o JSON de dados e importe-o no outro computador. Para levar os dados do plugin para a ferramenta web, exporte o JSON de dados e use **Importar dados** na aba **Catálogo**; para levar o modelo, exporte o JSON de modelo e use **Importar modelo 3D**.

## 13. Ferramenta web

### 13.1 Como abrir

Acesse https://gabsdelo.github.io/projeto-app-marcenaria-site/web/ ou clique em **Abrir ferramenta web** no site. A ferramenta abre na aba **Importar**; a aba **Importar** fica disponível para carregar modelos. Os dados ficam salvos no `localStorage` do navegador e não são enviados a servidores.

Na ferramenta web, os controles exclusivos do SketchUp (ler o modelo aberto, verificar seleção, importar placas do modelo pelo SketchUp) não estão disponíveis. Em vez disso, use **Importar modelo 3D** na aba **Importar**.

### 13.2 Importar modelo 3D

Na aba **Importar**, clique em **Importar modelo 3D** e escolha o arquivo. O seletor aceita `.json` (`poam-modelo`), `.skp`, `.dxf`, `.obj`, `.stl`, `.gltf`, `.glb` e também mostra `.dwg` e `.cad` para exibir a orientação de conversão.

| Formato | O que é importado | Observações |
| --- | --- | --- |
| `.json` (`poam-modelo` v1) | Peças, grupos, malhas e linhas do pacote. | Preenche automaticamente a aba **Peças** com as placas do plugin e preserva peças manuais. |
| `.skp` | Malhas trianguladas, materiais/cores e curvas. | Lido no próprio navegador pela biblioteca OpenSKP 1.9.0 (MIT), carregada sob demanda na primeira importação. Não classifica placas nem preenche Peças. |
| `.dxf` (ASCII) | Faces (`3DFACE`, `SOLID`/`TRACE`), polilinhas (`LWPOLYLINE`, `POLYLINE`/`VERTEX`), linhas (`LINE`), círculos e arcos (`CIRCLE`, `ARC`). | Usa `$INSUNITS` do cabeçalho para converter para milímetros. Blocos/`INSERT` não são expandidos. DXF binário não é suportado. |
| `.obj` | Vértices, faces trianguladas/quads e linhas; materiais por `usemtl`. | `mtllib`/texturas externas não são carregadas. |
| `.stl` | Malhas trianguladas. | Aceita STL ASCII e STL binário. |
| `.gltf` | Malhas e materiais com buffers embutidos (data URI). | Buffers externos e texturas não são carregados. |
| `.glb` | Malhas e materiais em GLB. | Mesmas observações de materiais. |
| `.dwg` / `.cad` | Não interpretados diretamente. | O `.dwg` é binário proprietário; `.cad` não identifica um formato único. Exporte o modelo em DXF (ASCII) ou em `.skp`, `.obj`, `.stl`, `.gltf`/`.glb` e importe novamente. |

Todos os arquivos 3D são convertidos para **milímetros com eixo Z para cima**. As malhas são compactadas em base64 para ocupar menos espaço no armazenamento local. As linhas são guardadas como pares de pontos.

**Limites de importação:** até 300.000 triângulos e 20.000 linhas por arquivo. Se o arquivo exceder esses limites, a importação é truncada e um aviso é exibido no cartão **Peças encontradas** e na mensagem de status.

**Desempenho observado:** a amostra `DECO SALA 2 west elm 2.skp` (13,8 MB) foi importada no navegador em cerca de 2,5 a 3,6 segundos, gerando 51 malhas, 137.139 triângulos e 57 linhas, com pacote JSON de aproximadamente 3,3 MB. Arquivos maiores podem levar mais tempo e não caber no armazenamento local do navegador.

### 13.3 Após a importação

- Abra o cartão **Visualização 3D** para exibir o modelo; use **Sólido / Aramado**, órbita, zoom, pan, **Ocultar grupos** e **Recentralizar**.
- O cartão de métricas mostra **Geometria 3D**: quantidade de triângulos e, abaixo, malhas e linhas.
- Em modelos só de malhas/linhas, a árvore de grupos é substituída por uma tabela com malha, material, triângulos e dimensões (mm) e pelas orientações de uso.
- Com `poam-modelo` exportado pelo plugin, a aba **Peças** é preenchida automaticamente (substituindo apenas peças de origem SketchUp).
- **Exportar modelo (.json)** baixa um `poam-modelo` v1 com as malhas, linhas, metadados e estatísticas do modelo importado.

### 13.4 Backup e persistência na web

- **Exportar dados (.json)** (aba **Catálogo → Dados locais**) guarda catálogo, peças, biblioteca, parâmetros e o modelo atual.
- **Importar dados (.json)** carrega um backup de dados; se o arquivo for um `poam-modelo`, a ferramenta avisa para usar **Importar modelo 3D**.
- O modelo importado fica salvo no `localStorage` e é restaurado ao recarregar a página. Se o navegador recusar o armazenamento por falta de espaço (cota do `localStorage`), a ferramenta avisa que o modelo/dados valem apenas para a sessão atual e recomenda exportar o JSON.
- Para limpar os dados locais, use as ações de restauração/limpeza da própria ferramenta ou os dados de navegação do navegador.

## 14. Perguntas frequentes e solução de problemas

| Situação | Causa provável | O que fazer |
| --- | --- | --- |
| O menu **Extensões → Marcenaria** não aparece | Plugin não instalado, versão antiga ou SketchUp não reiniciado. | Reinstale o RBZ 0.8.0, reinicie o SketchUp e confira o Gerenciador de Extensões. |
| **Ler modelo** não encontra placas | Nenhum grupo/componente selecionado ou entidades fora do critério de placa. | Verifique se o modelo tem grupos/componentes; ajuste **Espessura máx. de placa**; confira a árvore e os itens **Ignorados**. |
| Móveis modelados como um único grupo/bloco | Blocos maciços são ignorados. | Modele as placas como grupos/componentes separados ou cadastre peças manualmente. |
| A seleção mostra **Atenção** ou **Erro** | Medidas inválidas, material ausente, estrutura/contêiner ou placa com filhos. | Corrija o modelo ou trate a peça manualmente após revisar as medidas. |
| Visualizador 3D vazio | Nenhum modelo lido/importado ou modelo sem geometria. | Leia o modelo no plugin ou importe um modelo 3D na ferramenta web. |
| Visualizador 3D sem WebGL | WebGL indisponível no ambiente. | O visualizador muda automaticamente para Canvas 2D; verifique aceleração de hardware/drivers se quiser WebGL. |
| Importação de `.dwg` ou `.cad` não funciona | Formatos não interpretados diretamente. | Exporte o arquivo em DXF ASCII (ou `.skp`, `.obj`, `.stl`, `.gltf`/`.glb`) e importe novamente. |
| Importação de `.skp` na web falha | Biblioteca vendorizada ausente ou arquivo corrompido. | Verifique se `web/vendor/openskp.bundle.js` está publicado junto da ferramenta web; teste outro arquivo. |
| Importação lenta ou truncada | Modelo com muitos triângulos/linhas. | Reduza a geometria no SketchUp ou exporte em partes; os limites são 300.000 triângulos e 20.000 linhas. |
| Aviso de armazenamento local cheio | Modelo grande demais para a cota do `localStorage`. | Exporte o modelo JSON para não perder o trabalho; ele continua disponível na sessão atual. |
| **Importar dados** recusa um JSON | O arquivo é um `poam-modelo`, não um backup de dados. | Use **Importar modelo 3D** na aba **Importar**. |
| Orçamento diferente do esperado | Preços, perda, fita, ferragens, mão de obra ou margem divergentes. | Revise o **Catálogo** e os **Parâmetros de custo**; use **Simulação & Total** para simular antes de aplicar. |
| Dados do plugin não aparecem na web | Backups diferentes. | Exporte **Dados (.json)** no plugin e use **Importar dados** na web; exporte o modelo e use **Importar modelo 3D**. |

## 15. Limitações e boas práticas

- O plugin não faz otimização de chapas nem plano de corte; a lista de peças é uma base para o planejamento.
- A espessura é inferida pelo menor lado do envelope; modelagens fora do padrão podem exigir ajuste manual.
- No plugin, o visualizador 3D mostra caixas orientadas (envelopes), não a geometria detalhada, texturas ou superfícies curvas.
- Na ferramenta web, o visualizador mostra malhas trianguladas e linhas; texturas e curvas complexas não são renderizadas.
- A importação direta de arquivos 3D na web serve para visualização/conferência: não classifica placas nem preenche automaticamente a lista de peças.
- O pacote `poam-modelo` exportado pelo plugin está sujeito ao limite de 5.000 itens do scanner; a importação direta na web está sujeita aos limites de 300.000 triângulos e 20.000 linhas.
- Os dados do plugin ficam nas preferências locais do SketchUp; os da ferramenta web, no armazenamento local do navegador. Faça backups JSON com regularidade.
- A simulação só altera o catálogo quando **Aplicar ao catálogo** é acionado.
- O orçamento não inclui impostos, frete, ferragens detalhadas por peça ou perdas específicas de fornecedor.
- O plugin ainda não sincroniza com o backend do app principal nem entre computadores; a troca é feita por JSON.
- O Discord oficial do projeto, quando existir, será operado apenas por bot oficial e token em variável de ambiente; nunca use self-bot nem compartilhe tokens. Os canais sociais permanecem vazios até que existam endereços oficiais.
- **POAM** é um nome provisório.

## 16. Privacidade e segurança

- O plugin lê o modelo localmente no SketchUp e grava dados nas preferências locais; não envia dados para servidores.
- A ferramenta web é 100% estática no GitHub Pages: os arquivos escolhidos são lidos no próprio navegador (inclusive `.skp` com OpenSKP) e não são enviados a servidores. O único recurso externo do site institucional é o carregamento das fontes Google; a ferramenta web não depende de CDN para funcionar.
- O e-mail oficial de contato é **Delorenzo01@outlook.com**.
- Não há credenciais, tokens ou segredos no código do plugin, do site ou da ferramenta web.

## Apêndice A — Checklist rápido

- [ ] Solicitei acesso e recebi o RBZ por e-mail (ou gerei o pacote para desenvolvimento local).
- [ ] Instalei o RBZ 0.8.0 e reiniciei o SketchUp.
- [ ] Li o modelo e conferi placas, estruturas e ignorados.
- [ ] Revisei a árvore de grupos e o visualizador 3D (Sólido/Aramado).
- [ ] Verifiquei a seleção dos itens críticos.
- [ ] Importei as placas para a lista e revisei quantidade, material e fita.
- [ ] Cadastrei/atualizei preços e densidades no Catálogo.
- [ ] Conferi a Lista de materiais e os custos no Orçamento.
- [ ] Exportei os CSVs e o JSON de dados (backup).
- [ ] Exportei o modelo JSON e abri na ferramenta web, se necessário.
- [ ] Confirmei que o orçamento é uma estimativa e precisa de validação profissional.

## Apêndice B — Contrato `poam-modelo` v1

O pacote exportado pelo plugin e pela ferramenta web é um JSON com os campos principais:

| Campo | Descrição |
| --- | --- |
| `formato` | Sempre `"poam-modelo"`. |
| `versao` | Sempre `1`. |
| `gerado_por`, `exportado_em` | Origem e data/hora da geração. |
| `nome`, `arquivo` | Nome do modelo e arquivo de origem. |
| `unidades`, `unidades_originais` | Unidades de saída (`mm`) e de origem. |
| `caixa` | Caixa global (`min`, `max`, `tamanho`) em milímetros. |
| `estatisticas` | Contagens de peças, placas, grupos, estruturas, ignorados, truncado, seleção e, quando houver, malhas, triângulos, linhas e vértices. |
| `grupos` | Grupos/componentes com envelope, hierarquia e geometria de mundo. |
| `pecas` | Placas com medidas, material, envelope e geometria de mundo. |
| `malhas` | Opcional (arquivos 3D diretos): malhas compactadas em base64 (`v`, `i`, `i32`, `min`, `max`, `tris`, `vertices`, material, cor e nome). |
| `linhas` | Opcional: lista plana de segmentos `[x1,y1,z1,x2,y2,z2,...]` em milímetros. |
| `origem_formato`, `avisos` | Opcional: formato de origem (ex.: `skp`, `obj`, `dxf`) e avisos de truncamento/limitação. |

As coordenadas de `malhas` e `linhas` estão em milímetros, com eixo Z para cima. As malhas usam vértices quantizados em `Uint16` (base64) e índices em `Uint16` ou `Uint32` (`i32: true`).
