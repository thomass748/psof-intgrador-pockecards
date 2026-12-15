# PokéCards TCG

**Repositório:** `psof-intgrador-pockecards`

# MARCO 1 — Planejamento do projeto

## 1. Sobre o projeto

O PokéCards TCG é um portal de cartas Pokémon que utiliza a PokéAPI para apresentar informações dos Pokémon, organizados por elementos: Fogo, Água, Terra e Planta.

## 2. Objetivo

Desenvolver um site organizado e responsivo, permitindo que os usuários consultem cartas Pokémon e suas principais características.

## 3. Tecnologias previstas

- HTML5
- CSS3
- JavaScript
- PokéAPI
- Git e GitHub
- GitHub Projects

## 4. Requisitos funcionais (RF)

- **RF01:** Consultar Pokémon utilizando a PokéAPI.
- **RF02:** Exibir no mínimo seis cartas em cada categoria.
- **RF03:** Apresentar nome, número, imagem, tipos, altura, peso e HP.
- **RF04:** Possuir menu de navegação entre as páginas.
- **RF05:** Exibir uma mensagem enquanto os dados são carregados.
- **RF06:** Informar o usuário caso ocorra um erro ao carregar os dados.
- **RF07:** Organizar os Pokémon em categorias por elemento.
- **RF08:** Exibir uma imagem alternativa quando a imagem oficial não estiver disponível.
- **RF09:** Permitir retornar à página inicial.
- **RF10:** Identificar visualmente o elemento de cada Pokémon.
- **RF11:** Atualizar as cartas conforme a categoria selecionada.

## 5. Requisitos não funcionais (RNF)

- **RNF01:** O site deve ser responsivo para computadores, tablets e celulares.
- **RNF02:** Utilizar HTML semântico e código organizado.
- **RNF03:** Utilizar JavaScript com async/await e Promise.all.
- **RNF04:** Manter uma identidade visual consistente.
- **RNF05:** Possuir navegação simples e intuitiva.
- **RNF06:** Manter as proporções das imagens.
- **RNF07:** Utilizar nomes claros para arquivos e variáveis.
- **RNF08:** Evitar requisições desnecessárias à API.
- **RNF09:** Destacar botões e elementos interativos.
- **RNF10:** Garantir um carregamento adequado das páginas.

## 6. Regras de negócio (RN)

- **RN01:** Converter a altura de decímetros para metros, dividindo por 10.
- **RN02:** Converter o peso de hectogramas para quilogramas, dividindo por 10.
- **RN03:** Exibir os nomes dos Pokémon em letras maiúsculas.
- **RN04:** Utilizar as imagens oficiais disponibilizadas pela PokéAPI.
- **RN05:** Exibir inicialmente seis cartas por categoria.
- **RN06:** O número da carta deve corresponder ao ID oficial do Pokémon.
- **RN07:** Utilizar uma imagem alternativa quando a oficial não estiver disponível.
- **RN08:** O HP apresentado deve corresponder ao atributo de vida da API.
- **RN09:** Todas as informações de uma carta devem pertencer ao mesmo Pokémon.

## 7. Histórias de usuário

- **HU01:** Como usuário, quero visualizar a página inicial para conhecer o projeto.
- **HU02:** Como usuário, quero acessar as categorias para encontrar Pokémon por elemento.
- **HU03:** Como usuário, quero visualizar as cartas e suas características.
- **HU04:** Como usuário, quero navegar facilmente entre as páginas.
- **HU05:** Como usuário, quero visualizar imagens oficiais dos Pokémon.
- **HU06:** Como usuário, quero receber mensagens quando ocorrer algum erro no carregamento.

## 8. Descrição da página inicial

A página inicial (`index.html`) será a apresentação principal do PokéCards TCG.

Ela será dividida nas seguintes partes:

- **Cabeçalho:** apresentará o logotipo e o nome PokéCards TCG.
- **Menu de navegação:** permitirá acessar as páginas Início, Equipe, Fogo, Água, Terra e Planta.
- **Seção de apresentação:** terá um título, uma breve descrição do projeto e uma introdução ao universo das cartas Pokémon.
- **Seção de categorias:** apresentará opções visuais para acessar os quatro elementos.
- **Rodapé:** conterá informações sobre o projeto e os integrantes da equipe.

A página deverá possuir uma identidade visual inspirada no universo Pokémon, com organização simples e adaptação para diferentes tamanhos de tela.

## 9. Organização da equipe

| Integrante | Função | Responsabilidade |
|---|---|---|
| Tomas | Scrum Master | Organizar as atividades e acompanhar o andamento do projeto. |
| Arthur | Product Owner / Documentação | Definir prioridades e elaborar a documentação. |
| Cauã | Desenvolvimento Front-end | Desenvolver a estrutura e a interface do site. |
| Pedro | JavaScript / API | Trabalhar na integração com a PokéAPI. |
| Enzo Bonelli | Testes e integração | Verificar o funcionamento e auxiliar na integração. |

## 10. Cronograma interno

| Atividade | Responsável | Tempo previsto |
|---|---|---:|
| Definição do tema e objetivo | Toda a equipe | 1 hora |
| Levantamento dos requisitos e regras | Arthur | 2 horas |
| Organização das histórias de usuário | Arthur e Tomas | 1 hora |
| Descrição da página inicial | Cauã | 1 hora |
| Organização do Kanban | Tomas | 1 hora |
| Revisão da documentação | Toda a equipe | 1 hora |

**Carga horária prevista: 7 horas.**

## 11. Organização do Kanban

O acompanhamento das atividades será realizado pelo GitHub Projects, utilizando quatro colunas:

- **Backlog:** tarefas identificadas que ainda não foram planejadas.
- **A fazer:** tarefas prontas para serem iniciadas.
- **Em andamento:** atividades que estão sendo desenvolvidas.
- **Concluído:** tarefas finalizadas e revisadas.

### Cartões iniciais do Kanban

| Tarefa | Responsável | História relacionada |
|---|---|---|
| Criar a página inicial | Cauã | HU01 |
| Criar o menu de navegação | Cauã | HU04 |
| Organizar as categorias | Cauã | HU02 |
| Integrar a PokéAPI | Pedro | HU03 |
| Exibir imagens dos Pokémon | Pedro | HU05 |
| Implementar mensagens de erro | Pedro | HU06 |
| Testar a navegação | Enzo Bonelli | HU04 |
| Revisar os requisitos | Arthur | — |
| Organizar as atividades | Tomas | — |

As tarefas serão distribuídas entre as colunas conforme o andamento do projeto.

## 12. Critérios de conclusão do Marco 1

- [ ] Objetivo e proposta do projeto definidos.
- [ ] Requisitos funcionais documentados.
- [ ] Requisitos não funcionais documentados.
- [ ] Regras de negócio definidas.
- [ ] Histórias de usuário elaboradas.
- [ ] Responsabilidades dos integrantes distribuídas.
- [ ] Cronograma interno definido.
- [ ] Kanban organizado no GitHub Projects.
- [ ] Descrição da página inicial documentada.

---

# MARCO 2 — Estruturação e prototipagem

## 1. Objetivo

Preparar a estrutura inicial do projeto, organizar os arquivos no GitHub e desenvolver o protótipo visual do site.

## 2. Organização do repositório

O projeto deverá possuir a seguinte estrutura de pastas:

```text
psof-intgrador-pockecards/
│
├── index.html
├── equipe.html
│
├── pages/
│   ├── fogo.html
│   ├── agua.html
│   ├── terra.html
│   └── planta.html
│
├── css/
│   ├── global.css
│   ├── cards.css
│   └── temas.css
│
├── js/
│   └── api.js
│
├── img/
│   ├── logo.png
│   └── equipe/
│
└── README.md
```

## 3. Atividades do Marco 2

- Criar o repositório no GitHub.
- Adicionar os integrantes como colaboradores.
- Criar e enviar a estrutura oficial de pastas.
- Desenvolver o wireframe completo do site.
- Definir o visual das cartas Pokémon.
- Criar a página inicial (`index.html`).
- Criar a página da equipe (`equipe.html`).
- Criar o arquivo de estilos gerais (`global.css`).
- Organizar os arquivos e realizar os primeiros commits.

## 4. Wireframe

O wireframe deverá apresentar a organização visual das páginas, incluindo:

- Cabeçalho com logotipo e nome do projeto.
- Menu de navegação.
- Área de apresentação.
- Categorias dos elementos.
- Organização das cartas Pokémon.
- Rodapé.

Também deverá apresentar a estrutura de uma carta, indicando onde ficarão o nome, número, imagem, tipos, altura, peso e HP.

## 5. Entregas do Marco 2

- [ ] Repositório criado e colaboradores adicionados.
- [ ] Estrutura oficial de pastas criada e enviada ao GitHub.
- [ ] Wireframe completo do site.
- [ ] Wireframe da carta Pokémon.
- [ ] Página inicial criada.
- [ ] Página da equipe criada.
- [ ] Arquivo `global.css` criado.
- [ ] Primeiros commits realizados.

---

# MARCO 3 — Desenvolvimento e integração

## 1. Objetivo

Desenvolver o funcionamento do PokéCards TCG, integrar a PokéAPI e finalizar as páginas com as cartas Pokémon.

## 2. Integração com a PokéAPI

A integração será realizada pelo arquivo `js/api.js`.

**Endpoint utilizado:**

```text
https://pokeapi.co/api/v2/type/{elemento}
```

A aplicação deverá:

- Consultar os Pokémon de cada elemento.
- Selecionar pelo menos seis Pokémon por categoria.
- Buscar os dados completos de cada Pokémon.
- Utilizar `async/await` e `Promise.all`.
- Exibir as imagens oficiais.
- Apresentar os atributos de cada Pokémon.

## 3. Desenvolvimento das páginas

Serão desenvolvidas quatro páginas de categorias:

| Página | Categoria |
|---|---|
| `fogo.html` | Pokémon de Fogo |
| `agua.html` | Pokémon de Água |
| `terra.html` | Pokémon de Terra |
| `planta.html` | Pokémon de Planta |

Cada página deverá apresentar no mínimo seis cartas Pokémon, seguindo a identidade visual definida no wireframe.

## 4. Funcionamento das cartas

Cada carta deverá apresentar:

- Nome do Pokémon.
- Número de identificação.
- Imagem oficial.
- Tipo ou tipos.
- Altura.
- Peso.
- HP.

As informações deverão ser obtidas diretamente da PokéAPI.

## 5. Carregamento e tratamento de erros

O site deverá apresentar uma mensagem enquanto os dados estiverem sendo carregados.

Caso ocorra uma falha na conexão ou na consulta à API, deverá ser exibida uma mensagem informando o problema ao usuário.

## 6. Integração com Git e GitHub

Durante o desenvolvimento, a equipe deverá:

- Criar branches para as funcionalidades.
- Realizar commits com mensagens claras.
- Enviar as alterações para o GitHub.
- Abrir Pull Requests.
- Revisar as alterações dos integrantes.
- Resolver possíveis conflitos.
- Mesclar os Pull Requests na branch `main`.

Não deverão ser realizadas alterações diretamente na `main` durante o desenvolvimento das funcionalidades.

## 7. Testes e validação

- [ ] Verificar se todas as páginas abrem corretamente.
- [ ] Testar os links do menu de navegação.
- [ ] Confirmar o carregamento de pelo menos seis cartas por categoria.
- [ ] Conferir as informações exibidas nas cartas.
- [ ] Verificar se as imagens estão funcionando.
- [ ] Testar as mensagens de carregamento.
- [ ] Testar o tratamento de erros da API.
- [ ] Verificar a responsividade em diferentes telas.
- [ ] Conferir se os Pull Requests foram revisados e mesclados.

## 8. Entregas do Marco 3

- [ ] Arquivo `js/api.js` funcionando.
- [ ] Integração com a PokéAPI concluída.
- [ ] Quatro páginas de categorias desenvolvidas.
- [ ] No mínimo seis cartas em cada categoria.
- [ ] Mensagens de carregamento e erro implementadas.
- [ ] Navegação entre as páginas funcionando.
- [ ] Layout responsivo.
- [ ] Pull Requests revisados e mesclados na `main`.
- [ ] Projeto funcional e pronto para apresentação.

## 9. Apresentação final

Na apresentação final, a equipe deverá demonstrar:

- A navegação entre as páginas.
- A organização das categorias.
- As cartas e suas informações.
- O funcionamento da integração com a PokéAPI.
- O trabalho realizado em equipe com Git e GitHub.



