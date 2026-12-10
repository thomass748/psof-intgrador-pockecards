+-----------------------------------------------------------------------+

| Breadcrumb: Início > {card.set.name} > {card.name} (#{card.number})   |
+-----------------------------------------------------------------------+

|                                |                                      |
|   +------------------------+   |  [card.set.images.logo]              |
|   |                        |   |  [H1: {card.name} - #{card.number}]  |
|   |  [card.images.large]   |   |  Artista: {card.artist}              |
|   |                        |   |  Raridade: {card.rarity}             |
|   |                        |   |  ----------------------------------  |
|   +------------------------+   |  Ref. Mercado (TCGPlayer):           |
|                                |  ${card.tcgplayer.prices.holofoil.market}
|                                |                                      |
|                                |  [ Qtd: - 1 + ]  [ADICIONAR AO CARRINHO]
+-----------------------------------------------------------------------+

| [H2: Dados Técnicos da API]                                           |
| • Tipo: {card.types[]} | HP: {card.hp} | Subtipo: {card.subtypes[]}   |
| • Habilidades: {card.abilities[].name} -> {card.abilities[].text}     |
| • Ataques: {card.attacks[].name} ({card.attacks[].damage})            |
| • Fraqueza: {card.weaknesses[]} | Recuo: {card.convertedRetreatCost}  |
| • Legalidade: Standard ({card.legalities.standard})                   |
+-----------------------------------------------------------------------+
