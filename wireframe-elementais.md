+-------------------------------------------------------------------------+
| [img/logo.png] PokéCards TCG | Início | [Ativo] | ... | Equipe | (RF04, RF09, RNF05)
+-------------------------------------------------------------------------+

+-------------------------------------------------------------------------+
| [Ícone Elemental] [H1: ELEMENTO {TIPO.toUpperCase()}] (RF07, RF10)      |
| [P: Cartas dinâmicas obtidas via /api/v2/type/{elemento}] (RF01, RF11)  |
+-------------------------------------------------------------------------+

+-------------------------------------------------------------------------+
| [Grid Responsivo (RNF01): 3 Col Desktop | 2 Col Tablet | 1 Col Mobile]  |
| [Exibição Inicial: 6 cartas por categoria] (RF02, RN05)                 |
|                                                                         |
| +---------------------+ +---------------------+ +---------------------+ |
| | #{id} {NAME}  HP{hp}| | #{id} {NAME}  HP{hp}| | #{id} {NAME}  HP{hp}| |
| | [official-artwork]  | | [official-artwork]  | | [official-artwork]  | |
| | [{types[]}] (RF10)  | | [{types[]}] (RF10)  | | [{types[]}] (RF10)  | |
| | Alt:{h/10}m P:{w/10}| | Alt:{h/10}m P:{w/10}| | Alt:{h/10}m P:{w/10}| |
| | [Barra HP] (RN08)   | | [Barra HP] (RN08)   | | [Barra HP] (RN08)   | |
| +---------------------+ +---------------------+ +---------------------+ |
|                                                                         |
| +---------------------+ +---------------------+ +---------------------+ |
| | #{id} {NAME}  HP{hp}| | #{id} {NAME}  HP{hp}| | #{id} {NAME}  HP{hp}| |
| | [official-artwork]  | | [official-artwork]  | | [official-artwork]  | |
| | [{types[]}] (RF10)  | | [{types[]}] (RF10)  | | [{types[]}] (RF10)  | |
| | Alt:{h/10}m P:{w/10}| | Alt:{h/10}m P:{w/10}| | Alt:{h/10}m P:{w/10}| |
| | [Barra HP] (RN08)   | | [Barra HP] (RN08)   | | [Barra HP] (RN08)   | |
| +---------------------+ +---------------------+ +---------------------+ |
+-------------------------------------------------------------------------+

+-------------------------------------------------------------------------+
| [H2: Feedback Visual de Estados Assíncronos] (RNF03, RNF10)              |
| • Carregamento (RF05): <div class="loading">Invocando cartas...</div>   |
| • Erro de Rede (RF06): <div class="erro">Falha ao conectar à API.</div> |
+-------------------------------------------------------------------------+
