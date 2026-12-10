+-------------------------------------------------------------------------+
| [img/logo.png] PokéCards TCG | Início | Fogo | Água | Terra | Planta | Equipe | (RF04, RF09)
+-------------------------------------------------------------------------+

+-------------------------------------------------------------------------+
| [Badge: Projeto Integrador Final - Consumo Assíncrono de API]           |
|                                                                         |
| [H1: Explore o Universo Pokémon em Cartas Colecionáveis estilo TCG]     |
|                                                                         |
| +-----------------------------------+ +-------------------------------+ |
| | [P: O PokéCards TCG transforma    | | CHARIZARD #006 (RN03, RN06)   | |
| |  dados reais extraídos em tempo   | |                               | |
| |  real da PokéAPI em cartas...]    | | [sprites.other['official-     | |
| |                                   | |  artwork'].front_default]     | |
| | [BTN: Explorar Coleções] (RNF09)  | | FIRE / FLYING                 | |
| | [BTN: Conhecer a Equipe] (RNF09)  | | Altura: 1.7 m • Peso: 90.5 kg | |
| +-----------------------------------+ +-------------------------------+ |
+-------------------------------------------------------------------------+

+-------------------------------------------------------------------------+
| [H2: Arquitetura & Tecnologias do Portal] (RNF02, RNF04)                |
| [P: Integração completa entre Engenharia de Software, Frontend...]      |
|                                                                         |
| +---------------------------------------------------------------------+ |
| | 🌐 PokéAPI v2 (Fonte de Dados) (RF01)                               | |
| | Consumo direto da API pública RESTful com respostas em JSON aberto, | |
| | política CORS liberada e sem necessidade de chaves secretas.        | |
| +---------------------------------------------------------------------+ |
| +---------------------------------------------------------------------+ |
| | ⚡ Stack Frontend & Assincronismo (RNF03)                           | |
| | Estruturado com HTML5 semântico, CSS3 (Grid & Flexbox) e JS ES6+    | |
| | utilizando fetch, async/await e Promise.all().                      | |
| +---------------------------------------------------------------------+ |
| +---------------------------------------------------------------------+ |
| | 🃏 Anatomia & Regras TCG (RF03, RN01, RN02, RN08)                   | |
| | Converte decímetros para metros (m) e hectogramas para kg,          | |
| | exibindo arte oficial, tipos e barra de pontos de vida (HP).        | |
| +---------------------------------------------------------------------+ |
+-------------------------------------------------------------------------+

+-------------------------------------------------------------------------+
| [H2: Selecione um Elemento para Abrir o Deck] (RF02, RF07, RN05)        |
| [P: Cada categoria carrega dinamicamente 6 cartas exclusivas da PokéAPI]|
|                                                                         |
| +---------------+ +---------------+ +---------------+ +---------------+ |
| | 🔥            | | 💧            | | 🪨            | | 🌿            | |
| | Elemento Fogo | | Elemento Água | | Elemento Terra| | ElementoPlanta| |
| | Tipo Fire     | | Tipo Water    | | Tipo Ground   | | Tipo Grass    | |
| | [Ver 6 cartas]| | [Ver 6 cartas]| | [Ver 6 cartas]| | [Ver 6 cartas]| |
| | -> fogo.html  | | -> agua.html  | | -> terra.html | | -> planta.html| |
| +---------------+ +---------------+ +---------------+ +---------------+ |
+-------------------------------------------------------------------------+

+-------------------------------------------------------------------------+
| [FOOTER: PokéCards TCG — Projeto Integrador Final] (RNF02)              |
+-------------------------------------------------------------------------+
