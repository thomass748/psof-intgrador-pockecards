# PokéCards TCG

**Repositório:** `psof-intgrador-pockecards`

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

## 7. Descrição da página inicial

A página inicial (`index.html`) será a apresentação principal do PokéCards TCG.

Ela será dividida nas seguintes partes:

- **Cabeçalho:** apresentará o logotipo e o nome PokéCards TCG.
- **Menu de navegação:** permitirá acessar as páginas Início, Equipe, Fogo, Água, Terra e Planta.
- **Seção de apresentação:** terá um título, uma breve descrição do projeto e uma introdução ao universo das cartas Pokémon.
- **Seção de categorias:** apresentará opções visuais para acessar os quatro elementos.
- **Rodapé:** conterá informações sobre o projeto e os integrantes da equipe.

A página deverá possuir uma identidade visual inspirada no universo Pokémon, com organização simples e adaptação para diferentes tamanhos de tela.

## 8. Organização da equipe

| Integrante | Função | Responsabilidade |
|---|---|---|
| Tomas | Scrum Master | Organizar as atividades e acompanhar o andamento do projeto. |
| Arthur | Product Owner / Documentação | Definir prioridades e elaborar a documentação. |
| Cauã | Desenvolvimento Front-end | Desenvolver a estrutura e a interface do site. |
| Pedro | JavaScript / API | Trabalhar na integração com a PokéAPI. |
| Enzo Bonelli | Testes e integração | Verificar o funcionamento e auxiliar na integração. |

## 9. Cronograma interno

| Atividade | Responsável | Tempo previsto |
|---|---|---:|
| Definição do tema e objetivo | Toda a equipe | 1 hora |
| Levantamento dos requisitos e regras | Arthur | 2 horas |
| Organização das histórias de usuário | Arthur e Tomas | 1 hora |
| Descrição da página inicial | Cauã | 1 hora |
| Organização do Kanban | Tomas | 1 hora |
| Revisão da documentação | Toda a equipe | 1 hora |

**Carga horária prevista: 7 horas.**

## 10. Entrega do Marco 1

Ao final desta etapa, a equipe terá o planejamento inicial do PokéCards TCG documentado, com os requisitos, as regras de negócio, as histórias de usuário, a divisão de responsabilidades, o cronograma e a organização das tarefas.

O desenvolvimento e a implementação do site serão realizados nas próximas etapas do projeto.
