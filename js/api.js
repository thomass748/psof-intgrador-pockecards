// Modulo de consumo da PokeAPI usando fetch, async/await e Promise.all

const nomesTipos = {
  fire: "Fogo",
  water: "Água",
  ground: "Terra",
  rock: "Pedra",
  grass: "Planta",
  poison: "Veneno",
  flying: "Voador",
  normal: "Normal",
  electric: "Elétrico",
  ice: "Gelo",
  fighting: "Lutador",
  psychic: "Psíquico",
  bug: "Inseto",
  ghost: "Fantasma",
  dragon: "Dragão",
  dark: "Sombrio",
  steel: "Aço",
  fairy: "Fada"
};

function pegarAtributo(stats, nome) {
  for (let i = 0; i < stats.length; i++) {
    if (stats[i].stat.name === nome) {
      return stats[i].base_stat;
    }
  }
  return 0;
}

function calcularLarguraBarra(valor) {
  let porcentagem = Math.round((valor / 150) * 100);
  if (porcentagem > 100) {
    porcentagem = 100;
  }
  return porcentagem;
}

function montarCardHTML(pokemon) {
  const numero = "#" + String(pokemon.id).padStart(3, "0");
  const nome = pokemon.name.toUpperCase();

  // Pega a arte oficial ou usa o sprite padrao caso falte
  const imagem =
    pokemon.sprites.other["official-artwork"].front_default ||
    pokemon.sprites.front_default;

  // RN01: converte decimetros para metros e hectogramas para quilos
  const altura = (pokemon.height / 10).toFixed(1);
  const peso = (pokemon.weight / 10).toFixed(1);

  const hp = pegarAtributo(pokemon.stats, "hp");
  const ataque = pegarAtributo(pokemon.stats, "attack");
  const defesa = pegarAtributo(pokemon.stats, "defense");

  const largHp = calcularLarguraBarra(hp);
  const largAtk = calcularLarguraBarra(ataque);
  const largDef = calcularLarguraBarra(defesa);

  let badgesHTML = "";
  pokemon.types.forEach(function (item) {
    const tipoIngles = item.type.name;
    const tipoTraduzido = nomesTipos[tipoIngles] || tipoIngles;
    badgesHTML += `<span class="badge badge-${tipoIngles}">${tipoTraduzido}</span>`;
  });

  return `
    <article class="tcg-card">
      <header class="card-topo">
        <div class="card-titulo">
          <span class="card-id">${numero}</span>
          <h2 class="card-nome">${nome}</h2>
        </div>
        <span class="card-hp">HP ${hp}</span>
      </header>

      <div class="card-imagem">
        <img src="${imagem}" alt="Ilustração de ${pokemon.name}">
      </div>

      <div class="card-tipos">
        ${badgesHTML}
      </div>

      <div class="card-medidas">
        <span><strong>Altura:</strong> ${altura} m</span>
        <span><strong>Peso:</strong> ${peso} kg</span>
      </div>

      <div class="card-status">
        <div class="status-linha">
          <span class="status-nome">HP</span>
          <div class="barra-fundo">
            <div class="barra-valor" style="width: ${largHp}%;"></div>
          </div>
          <span class="status-numero">${hp}</span>
        </div>

        <div class="status-linha">
          <span class="status-nome">ATK</span>
          <div class="barra-fundo">
            <div class="barra-valor" style="width: ${largAtk}%;"></div>
          </div>
          <span class="status-numero">${ataque}</span>
        </div>

        <div class="status-linha">
          <span class="status-nome">DEF</span>
          <div class="barra-fundo">
            <div class="barra-valor" style="width: ${largDef}%;"></div>
          </div>
          <span class="status-numero">${defesa}</span>
        </div>
      </div>
    </article>
  `;
}

async function carregarCardsPorTipo(tipo, idContainer) {
  const container = document.getElementById(idContainer);
  if (!container) {
    return;
  }

  // Exibe mensagem de carregamento antes da requisicao
  container.innerHTML = `
    <div class="aviso-status">
      <p>Carregando cartas da PokéAPI...</p>
    </div>
  `;

  try {
    const respostaTipo = await fetch(`https://pokeapi.co/api/v2/type/${tipo}`);
    if (!respostaTipo.ok) {
      throw new Error("Erro ao buscar lista do tipo: " + respostaTipo.status);
    }

    const dadosTipo = await respostaTipo.json();
    const seisPrimeiros = dadosTipo.pokemon.slice(0, 6);

    // Busca os detalhes dos 6 Pokemon ao mesmo tempo com Promise.all
    const promessas = seisPrimeiros.map(async function (item) {
      const respostaPokemon = await fetch(item.pokemon.url);
      if (!respostaPokemon.ok) {
        throw new Error("Erro ao buscar detalhes: " + respostaPokemon.status);
      }
      return await respostaPokemon.json();
    });

    const pokemons = await Promise.all(promessas);

    let conteudoCards = "";
    pokemons.forEach(function (pokemon) {
      conteudoCards += montarCardHTML(pokemon);
    });

    container.innerHTML = conteudoCards;
  } catch (erro) {
    console.error("Erro na PokeAPI:", erro);
    container.innerHTML = `
      <div class="aviso-status aviso-erro">
        <p>Falha ao conectar com os servidores da PokéAPI. Verifique sua internet e tente novamente.</p>
        <button type="button" class="btn-recarregar" id="btn-tentar-novamente">Tentar novamente</button>
      </div>
    `;

    const botao = document.getElementById("btn-tentar-novamente");
    if (botao) {
      botao.addEventListener("click", function () {
        carregarCardsPorTipo(tipo, idContainer);
      });
    }
  }
}
