const recipes = [
  // ===================== PRATOS PRINCIPAIS (8) =====================
  {
    id: 1,
    title: "Pernil com Abacaxi",
    category: "Pratos Principais",
    time: "2h 15min (+12h marinada)",
    tagline: "Uma receita deliciosa para deixar seu Natal ainda mais especial!",
    image: "1.jpg",
    ingredients: [
      "1 peça de pernil suíno (aprox. 2 kg)",
      "2 dentes de alho amassados",
      "Suco de 2 limões",
      "1 cebola grande picada",
      "1 abacaxi grande (descascado e cortado em pedaços)",
      "1/2 xícara (chá) de açúcar mascavo",
      "1/2 xícara (chá) de molho shoyu",
      "1 colher (sopa) de sal",
      "Pimenta-do-reino a gosto",
      "Ramos de alecrim (opcional)"
    ],
    steps: [
      "Tempere o pernil com o alho, suco de limão, o sal, a pimenta e o shoyu. Deixe marinar por pelo menos 12 horas na geladeira (pode ser de um dia para o outro).",
      "Em uma assadeira, coloque o pernil e cubra com o abacaxi em pedaços, a cebola e o açúcar mascavo.",
      "Regue com o molho da marinada e cubra com papel alumínio.",
      "Leve ao forno preaquecido a 180 °C por cerca de 2 horas, regando com o próprio molho de vez em quando, até dourar.",
      "Retire do forno, deixe descansar por alguns minutos e sirva bem quente."
    ],
    tip: ""
  },
  {
    id: 2,
    title: "Lombo Natalino",
    category: "Pratos Principais",
    time: "1h 45min (+2h marinada)",
    tagline: "Sabor e carinho em cada fatia!",
    image: "2.jpg",
    ingredients: [
      "1 peça de lombo suíno (aprox. 1,5 kg)",
      "4 dentes de alho amassados",
      "Suco de 1 limão",
      "1 colher (sopa) de mostarda",
      "1 colher (sopa) de mel",
      "1/2 xícara (chá) de ketchup",
      "1 colher (sopa) de azeite",
      "Sal, pimenta-do-reino e ervas a gosto"
    ],
    steps: [
      "Em um recipiente, misture o alho, o limão, a mostarda, o mel, o ketchup, o azeite, o sal e a pimenta.",
      "Esfregue bem essa mistura no lombo e deixe marinar por pelo menos 2 horas (pode ser de um dia para o outro).",
      "Coloque em uma assadeira, cubra com papel alumínio e leve ao forno preaquecido a 180 °C por cerca de 1 hora.",
      "Retire o papel alumínio, regue com o próprio molho e deixe dourar por mais 30 minutos.",
      "Fatie e sirva quente."
    ],
    tip: ""
  },
  {
    id: 4,
    title: "Pernil na Cerveja Preta",
    category: "Pratos Principais",
    time: "2h 40min (+4h marinada)",
    tagline: "Maciez e um sabor incrível para o seu Natal!",
    image: "4.jpg",
    ingredients: [
      "1 peça de pernil suíno (aprox. 2 kg)",
      "3 dentes de alho amassados",
      "1 cebola grande picada",
      "1 lata de cerveja preta (350 ml)",
      "2 colheres (sopa) de mel ou açúcar mascavo",
      "2 colheres (sopa) de molho shoyu",
      "Sal, pimenta-do-reino e alecrim a gosto"
    ],
    steps: [
      "Tempere o pernil com alho, cebola, sal, pimenta e o shoyu. Deixe marinar por pelo menos 4 horas.",
      "Em uma panela grande, coloque o pernil, a cerveja preta e o mel. Tampe e leve ao forno preaquecido a 180 °C por cerca de 2 horas, regando de vez em quando com o caldo.",
      "Retire a tampa, deixe dourar por mais 30 minutos e sirva bem quente."
    ],
    tip: ""
  },
  {
    id: 10,
    title: "Peru de Natal Dourado na Manteiga",
    category: "Pratos Principais",
    time: "3h 30min",
    tagline: "Clássico da ceia com pele crocante e carne bem suculenta!",
    image: "10.jpg",
    ingredients: [
      "1 peru limpo (aprox. 4 kg)",
      "150 g de manteiga em ponto de pomada",
      "4 dentes de alho amassados",
      "Suco de 2 laranjas",
      "1 xícara (chá) de vinho branco seco",
      "Ramos de tomilho e alecrim frescos",
      "Sal e pimenta-do-reino a gosto"
    ],
    steps: [
      "Misture a manteiga com o alho, ervas picadas, sal e pimenta.",
      "Besunte todo o peru por fora e cuidadosamente por baixo da pele do peito.",
      "Coloque em uma assadeira, regue com o suco de laranja e o vinho branco e cubra com papel alumínio.",
      "Asse a 180 °C por cerca de 2h30, regando com o caldo da assadeira a cada 40 minutos.",
      "Retire o papel alumínio e deixe dourar por mais 45 a 60 minutos."
    ],
    tip: "Deixe descansar por 15 minutos antes de fatiar para manter a carne bem suculenta!"
  },
  {
    id: 11,
    title: "Tender ao Molho de Laranja e Mel",
    category: "Pratos Principais",
    time: "1h 10min",
    tagline: "Agridoce, aromático e lindo no centro da mesa!",
    image: "11.jpg",
    ingredients: [
      "1 peça de tender bolinha (aprox. 1 kg)",
      "Cravos-da-índia para decorar",
      "1 xícara (chá) de suco de laranja natural",
      "3 colheres (sopa) de mel",
      "1 colher (sopa) de mostarda",
      "1 colher (sopa) de manteiga"
    ],
    steps: [
      "Faça cortes superficiais em losangos por toda a superfície do tender e espete um cravo em cada encontro.",
      "Em uma panelinha, aqueça o suco de laranja, o mel, a mostarda e a manteiga até formar um molho brilhante.",
      "Coloque o tender em uma assadeira, regue com metade do molho e cubra com papel alumínio.",
      "Asse a 180 °C por 35 minutos. Retire o papel, pincele o restante do molho e deixe dourar por mais 20 minutos."
    ],
    tip: "Decore em volta com rodelas de laranja caramelizadas na própria assadeira."
  },
  {
    id: 21,
    title: "Bacalhau com Natas",
    category: "Pratos Principais",
    time: "1h 15min",
    tagline: "Cremoso, gratinado e inesquecível para a ceia!",
    image: "21.jpg",
    ingredients: [
      "600 g de bacalhau dessalgado e em lascas",
      "500 g de batatas em cubos",
      "1 cebola grande fatiada",
      "3 dentes de alho picados",
      "2 caixas de creme de leite (ou natas)",
      "1/2 xícara (chá) de azeite",
      "100 g de queijo parmesão ou muçarela ralado",
      "Sal, pimenta-do-reino e noz-moscada a gosto"
    ],
    steps: [
      "Cozinhe ou frite levemente as batatas em cubos até ficarem macias e reserve.",
      "Em uma panela, refogue a cebola e o alho no azeite até murcharem. Acrescente as lascas de bacalhau e refogue por 5 minutos.",
      "Misture as batatas, o creme de leite, noz-moscada, sal e pimenta.",
      "Transfira para um refratário, cubra com o queijo ralado e leve ao forno a 200 °C por cerca de 20 minutos até gratinar."
    ],
    tip: "Azeitonas pretas por cima dão o toque final clássico."
  },
  {
    id: 22,
    title: "Frango Assado com Ervas e Batatas",
    category: "Pratos Principais",
    time: "1h 50min",
    tagline: "Dourado por fora, macio por dentro e econômico!",
    image: "22.jpg",
    ingredients: [
      "1 frango inteiro (aprox. 2 kg)",
      "6 batatas médias em gomos",
      "4 dentes de alho amassados",
      "Suco de 1 limão",
      "3 colheres (sopa) de manteiga derretida",
      "Alecrim, tomilho e páprica doce a gosto",
      "Sal e pimenta-do-reino a gosto"
    ],
    steps: [
      "Tempere o frango por dentro e por fora com alho, limão, manteiga, ervas, páprica, sal e pimenta.",
      "Disponha o frango no centro de uma assadeira e coloque as batatas ao redor, envolvendo-as no tempero.",
      "Cubra com papel alumínio e asse a 180 °C por 1 hora.",
      "Retire o papel e asse por mais 40 minutos até dourar bem."
    ],
    tip: "Regue o frango com o caldo da assadeira na metade do tempo para ficar bem brilhante."
  },
  {
    id: 23,
    title: "Rocambole de Carne Natalino",
    category: "Pratos Principais",
    time: "1h 10min",
    tagline: "Recheado, bonito de fatiar e super saboroso!",
    image: "23.jpg",
    ingredients: [
      "1 kg de carne moída (patinho ou acém)",
      "1 pacote de creme de cebola",
      "1 ovo",
      "150 g de presunto fatiado",
      "200 g de queijo muçarela fatiado",
      "1 cenoura pequena ralada e cheiro-verde",
      "Bacon fatiado para cobrir (opcional)"
    ],
    steps: [
      "Misture a carne moída com o creme de cebola e o ovo até dar liga.",
      "Abra a massa sobre um papel-manteiga em formato de retângulo.",
      "Espalhe o presunto, a muçarela, a cenoura e o cheiro-verde.",
      "Enrole com cuidado usando o papel-manteiga, feche as pontas e cubra com fatias de bacon se desejar.",
      "Asse a 180 °C por cerca de 50 minutos até dourar."
    ],
    tip: "Espere 10 minutos antes de cortar para as fatias não desmancharem."
  },

  // ===================== ACOMPANHAMENTOS & PATÊS (9) =====================
  {
    id: 3,
    title: "Farofa Natalina",
    category: "Acompanhamentos",
    time: "25 min",
    tagline: "Uma farofa especial para um Natal ainda mais feliz!",
    image: "3.jpg",
    ingredients: [
      "2 colheres (sopa) de manteiga ou azeite",
      "1 cebola média picada",
      "2 dentes de alho picados",
      "2 xícaras (chá) de farinha de mandioca",
      "1/2 xícara (chá) de uvas-passas",
      "1/2 xícara (chá) de castanhas ou amêndoas picadas",
      "1/2 xícara (chá) de bacon em cubinhos (opcional)",
      "Sal a gosto e cheiro-verde"
    ],
    steps: [
      "Em uma panela, derreta a manteiga e refogue a cebola e o alho até dourar.",
      "Acrescente o bacon (se usar) e frite por alguns minutos.",
      "Adicione a farinha aos poucos, mexendo sempre, até ficar bem soltinha e levemente tostada.",
      "Misture as uvas-passas e as castanhas. Ajuste o sal e finalize com cheiro-verde."
    ],
    tip: ""
  },
  {
    id: 12,
    title: "Salpicão de Frango Natalino",
    category: "Acompanhamentos",
    time: "30 min",
    tagline: "Cremoso, crocante e indispensável nas festas!",
    image: "12.jpg",
    ingredients: [
      "500 g de peito de frango cozido e desfiado",
      "1 cenoura média ralada",
      "1 maçã verde picada em cubinhos",
      "1 lata de milho verde escorrida",
      "1/2 xícara (chá) de uvas-passas",
      "1/2 xícara (chá) de salsão picado (opcional)",
      "1 xícara (chá) de maionese",
      "1/2 caixinha de creme de leite",
      "Batata palha a gosto para finalizar"
    ],
    steps: [
      "Em uma tigela grande, misture o frango desfiado, a cenoura, a maçã, o milho, as passas e o salsão.",
      "Misture a maionese com o creme de leite, tempere com sal e pimenta e envolva bem todos os ingredientes.",
      "Leve à geladeira até a hora de servir.",
      "Na hora de levar à mesa, cubra com bastante batata palha."
    ],
    tip: "Deixe para colocar a batata palha somente na hora de servir para não murchar!"
  },
  {
    id: 13,
    title: "Arroz à Grega Especial",
    category: "Acompanhamentos",
    time: "35 min",
    tagline: "Colorido, soltinho e cheio de aroma de Natal!",
    image: "13.jpg",
    ingredients: [
      "2 xícaras (chá) de arroz cozido bem soltinho",
      "1/2 cenoura em cubinhos pequenos",
      "1/2 pimentão vermelho em cubinhos",
      "1/2 pimentão amarelo em cubinhos",
      "1/2 xícara (chá) de ervilhas frescas ou congeladas",
      "1/2 xícara (chá) de uvas-passas",
      "2 colheres (sopa) de manteiga",
      "Cheiro-verde picado e sal a gosto"
    ],
    steps: [
      "Em uma panela larga, derreta a manteiga e refogue a cenoura até ficar macia.",
      "Adicione os pimentões, as ervilhas e as uvas-passas, refogando por mais 3 minutos.",
      "Junte o arroz já cozido e misture delicadamente até aquecer tudo por igual.",
      "Ajuste o sal e finalize com cheiro-verde picado."
    ],
    tip: "Um punhado de amêndoas laminadas tostadas por cima deixa o prato ainda mais festivo."
  },
  {
    id: 14,
    title: "Salada de Maionese Festiva",
    category: "Acompanhamentos",
    time: "35 min",
    tagline: "Sabor de almoço em família com um toque especial!",
    image: "14.jpg",
    ingredients: [
      "4 batatas médias em cubos",
      "2 cenouras médias em cubos",
      "1 xícara (chá) de vagem picada",
      "1 maçã sem casca em cubinhos",
      "1/2 xícara (chá) de azeitonas verdes picadas",
      "1 xícara (chá) de maionese",
      "Suco de 1/2 limão",
      "Sal e cheiro-verde a gosto"
    ],
    steps: [
      "Cozinhe as batatas, as cenouras e a vagem em água com sal até ficarem macias, mas firmes. Escorra e deixe esfriar completamente.",
      "Em uma travessa, misture os legumes frios com a maçã e as azeitonas.",
      "Acrescente a maionese, o suco de limão e ajuste o sal.",
      "Finalize com cheiro-verde e leve à geladeira por pelo menos 1 hora antes de servir."
    ],
    tip: "Escorrer e esfriar totalmente os legumes evita que a maionese fique aguada."
  },
  {
    id: 24,
    title: "Patê de Frango Defumado",
    category: "Acompanhamentos",
    badge: "Patê",
    time: "15 min",
    tagline: "Cremoso, leve e perfeito para servir com torradinhas!",
    image: "24.jpg",
    ingredients: [
      "300 g de frango defumado desfiado (ou peito de frango temperado)",
      "150 g de cream cheese (ou requeijão cremoso)",
      "1/2 xícara (chá) de maionese",
      "1/4 de xícara (chá) de cenoura bem ralada",
      "2 colheres (sopa) de cheiro-verde picado",
      "Sal e pimenta-do-reino a gosto"
    ],
    steps: [
      "No processador ou tigela, misture o frango defumado bem picadinho com o cream cheese e a maionese.",
      "Acrescente a cenoura ralada e o cheiro-verde.",
      "Ajuste o sal e a pimenta e leve à geladeira por 30 minutos antes de servir com torradas ou biscoitos salgados."
    ],
    tip: "Decore com nozes picadas ou um raminho de alecrim."
  },
  {
    id: 25,
    title: "Patê de Atum com Ervas",
    category: "Acompanhamentos",
    badge: "Patê",
    time: "10 min",
    tagline: "Rápido, refrescante e sucesso garantido nas entradas!",
    image: "25.jpg",
    ingredients: [
      "2 latas de atum sólido escorrido",
      "3 colheres (sopa) de maionese",
      "3 colheres (sopa) de cream cheese ou ricota cremosa",
      "Suco de 1/2 limão",
      "1 colher (sopa) de azeitonas verdes bem picadas",
      "Cebolinha e salsa picadas a gosto"
    ],
    steps: [
      "Amasse bem o atum com um garfo em uma tigela.",
      "Misture a maionese, o cream cheese e o suco de limão até ficar um creme liso.",
      "Junte as azeitonas e as ervas frescas. Sirva gelado com pães fatiados ou torradas."
    ],
    tip: "Um fio de azeite extra virgem por cima na hora de servir realça ainda mais o sabor."
  },
  {
    id: 26,
    title: "Patê de Gorgonzola com Nozes e Damasco",
    category: "Acompanhamentos",
    badge: "Patê",
    time: "15 min",
    tagline: "Sofisticado, agridoce e com a cara das festas de fim de ano!",
    image: "26.jpg",
    ingredients: [
      "150 g de queijo gorgonzola",
      "200 g de cream cheese",
      "2 colheres (sopa) de creme de leite",
      "1/2 xícara (chá) de nozes picadas",
      "1/2 xícara (chá) de damascos picados em cubinhos",
      "Mel a gosto para finalizar"
    ],
    steps: [
      "Amasse o queijo gorgonzola com o cream cheese e o creme de leite até obter uma pasta homogênea.",
      "Misture metade das nozes e metade dos damascos.",
      "Passe para uma tigela bonita, cubra com o restante das nozes e damascos e regue com um fio de mel."
    ],
    tip: "Sirva em uma tábua com torradas, uvas e pão italiano."
  },
  {
    id: 27,
    title: "Batatas Rústicas ao Alecrim",
    category: "Acompanhamentos",
    time: "45 min",
    tagline: "Crocantes por fora, macias por dentro e super aromáticas!",
    image: "27.jpg",
    ingredients: [
      "800 g de batatas lavadas com casca em gomos",
      "4 colheres (sopa) de azeite",
      "3 dentes de alho levemente amassados",
      "2 ramos de alecrim fresco",
      "1 colher (chá) de páprica doce",
      "Sal grosso ou fino e pimenta-do-reino"
    ],
    steps: [
      "Disponha os gomos de batata em uma assadeira grande sem empilhar.",
      "Regue com azeite e misture com o alho, alecrim, páprica, sal e pimenta.",
      "Asse a 200 °C por cerca de 40 minutos, virando na metade do tempo, até ficarem bem douradas."
    ],
    tip: "Seque bem as batatas com um pano limpo antes de temperar para ficarem ainda mais crocantes."
  },
  {
    id: 28,
    title: "Cebola Caramelizada Especial",
    category: "Acompanhamentos",
    time: "35 min",
    tagline: "Acompanhamento perfeito para carnes, torradas e patês!",
    image: "28.jpg",
    ingredients: [
      "4 cebolas médias fatiadas bem finas",
      "2 colheres (sopa) de manteiga",
      "1 colher (sopa) de azeite",
      "2 colheres (sopa) de açúcar mascavo",
      "2 colheres (sopa) de vinagre balsâmico ou shoyu",
      "Sal a gosto"
    ],
    steps: [
      "Em uma frigideira larga, derreta a manteiga com o azeite em fogo baixo.",
      "Coloque as cebolas e mexa de tempos em tempos até ficarem bem murchas e douradas (cerca de 20 minutos).",
      "Acrescente o açúcar mascavo, o balsâmico e uma pitada de sal, mexendo por mais 5 minutos até encorpar."
    ],
    tip: "Fica maravilhosa servida morna ao lado do lombo ou do pernil!"
  },

  // ===================== SOBREMESAS (10) =====================
  {
    id: 5,
    title: "Pavê de Panetone",
    category: "Sobremesas",
    time: "30 min (+4h geladeira)",
    tagline: "Uma sobremesa natalina fácil, deliciosa e encantadora!",
    image: "5.jpg",
    ingredients: [
      "1 panetone (aprox. 400 g)",
      "2 xícaras (chá) de leite",
      "1 lata de leite condensado",
      "1 caixa de creme de leite (200 g)",
      "1 colher (sopa) de amido de milho",
      "1 colher (chá) de essência de baunilha",
      "1 xícara (chá) de chocolate em pó ou raspas de chocolate (opcional)"
    ],
    steps: [
      "Em uma panela, misture o leite, o leite condensado, o amido de milho e a baunilha. Leve ao fogo, mexendo sempre, até engrossar. Deixe esfriar e adicione o creme de leite, misturando bem.",
      "Corte o panetone em fatias ou cubos.",
      "Em um refratário, faça camadas: uma camada de creme, uma de panetone e repita o processo.",
      "Finalize com creme e polvilhe chocolate ralado ou raspas por cima.",
      "Leve à geladeira por pelo menos 4 horas antes de servir."
    ],
    tip: "Use panetone com frutas cristalizadas para um sabor ainda mais natalino!"
  },
  {
    id: 6,
    title: "Bombom na Travessa com Morangos",
    category: "Sobremesas",
    time: "30 min (+3h geladeira)",
    tagline: "Uma sobremesa fácil, cremosa e irresistível para o seu Natal!",
    image: "6.jpg",
    ingredients: [
      "1 pacote de biscoito maisena",
      "2 caixas de creme de leite",
      "1 lata de leite condensado",
      "1 xícara (chá) de leite",
      "4 colheres (sopa) de achocolatado (em pó)",
      "1 colher (sopa) de manteiga"
    ],
    steps: [
      "Em uma panela, misture o leite condensado, o leite, o achocolatado e a manteiga.",
      "Leve ao fogo médio, mexendo sempre, até engrossar. Desligue e deixe esfriar.",
      "Em um recipiente, misture o creme de leite até ficar um creme fofo.",
      "Em um refratário, faça camadas de biscoito, creme de chocolate e creme branco. Finalize com raspas de chocolate.",
      "Leve à geladeira por pelo menos 3 horas antes de servir."
    ],
    tip: "Decore com morangos, raspas de chocolate ou o que preferir!"
  },
  {
    id: 7,
    title: "Bombom na Travessa Clássico",
    category: "Sobremesas",
    time: "25 min (+2h geladeira)",
    tagline: "Uma sobremesa deliciosa para deixar o seu Natal ainda mais doce!",
    image: "7.jpg",
    ingredients: [
      "1 pacote de biscoito maisena",
      "1 lata de leite condensado",
      "2 caixas de creme de leite",
      "1 xícara (chá) de leite",
      "4 colheres (sopa) de achocolatado em pó (ou chocolate em pó)",
      "1 colher (sopa) de manteiga"
    ],
    steps: [
      "Em uma panela, misture o leite condensado, o creme de leite, o leite, o achocolatado e a manteiga.",
      "Leve ao fogo médio, mexendo sempre, até engrossar (creme de chocolate). Deixe esfriar.",
      "Em um refratário, faça uma camada de biscoito, uma camada do creme e repita as camadas, finalizando com o creme.",
      "Decore com raspas de chocolate ou pedaços de bombom.",
      "Leve à geladeira por pelo menos 2 horas e sirva gelado."
    ],
    tip: ""
  },
  {
    id: 8,
    title: "Sobremesa de Natal com Uva Verde",
    category: "Sobremesas",
    time: "20 min (+2h geladeira)",
    tagline: "Uma sobremesa leve, refrescante e perfeita para as festas!",
    image: "8.jpg",
    ingredients: [
      "1 pacote de bolacha maisena (ou de leite)",
      "1 lata de leite condensado",
      "1 caixinha de creme de leite (200 g)",
      "1 copo de suco de limão (ou 1/2 xícara de leite)",
      "1 cacho de uva verde sem semente",
      "Raspas de limão (opcional)"
    ],
    steps: [
      "Em um recipiente, misture o leite condensado, o creme de leite e o suco de limão, até formar um creme homogêneo e cremoso.",
      "Em uma travessa, faça camadas: creme, bolacha e uvas verdes.",
      "Repita as camadas, finalizando com creme e decore com uvas e raspas de limão.",
      "Leve à geladeira por pelo menos 2 horas antes de servir."
    ],
    tip: "Sirva bem geladinha e surpreenda sua família neste Natal!"
  },
  {
    id: 9,
    title: "Bombom na Travessa com Uva Verde",
    category: "Sobremesas",
    time: "30 min (+3h geladeira)",
    tagline: "Uma sobremesa fácil, cremosa e irresistível!",
    image: "9.jpg",
    ingredients: [
      "1 pacote de bolacha maisena (ou de chocolate)",
      "1 lata de leite condensado",
      "1 caixinha de creme de leite",
      "1 xícara (chá) de leite",
      "1 colher (sopa) de amido de milho",
      "1 colher (sopa) de chocolate em pó (ou achocolatado)",
      "1 caixa de uva verde sem sementes"
    ],
    steps: [
      "Em uma panela, misture o leite condensado, o leite, o amido de milho e o chocolate em pó.",
      "Leve ao fogo médio, mexendo sempre, até engrossar e formar um creme bem cremoso. Desligue o fogo e deixe esfriar.",
      "Em um refratário, faça uma camada de bolacha, depois coloque uma camada do creme, distribua as uvas verdes e cubra com mais uma camada de bolacha.",
      "Finalize com o restante do creme e decore com raspas de chocolate e uvas verdes.",
      "Leve à geladeira por pelo menos 3 horas antes de servir."
    ],
    tip: "Sirva geladinho e aproveite!"
  },
  {
    id: 15,
    title: "Rabanada Clássica de Natal",
    category: "Sobremesas",
    time: "30 min",
    tagline: "Douradinha por fora, macia por dentro e com cheirinho de canela!",
    image: "15.jpg",
    ingredients: [
      "2 pães franceses amanhecidos (ou pão para rabanada)",
      "2 xícaras (chá) de leite",
      "1/2 lata de leite condensado",
      "2 ovos batidos",
      "1 xícara (chá) de açúcar",
      "1 colher (sopa) de canela em pó",
      "Óleo ou manteiga para dourar"
    ],
    steps: [
      "Corte os pães em fatias médias.",
      "Misture o leite com o leite condensado em um prato fundo.",
      "Passe cada fatia rapidamente na mistura de leite e depois nos ovos batidos.",
      "Frite em óleo quente (ou doure na manteiga) até ficar dourada dos dois lados e escorra em papel-toalha.",
      "Passe no açúcar misturado com canela enquanto ainda estiver morna."
    ],
    tip: "Pão amanhecido segura melhor o leite sem desmanchar!"
  },
  {
    id: 16,
    title: "Mousse de Maracujá com Ganache",
    category: "Sobremesas",
    time: "20 min (+3h geladeira)",
    tagline: "O equilíbrio perfeito entre o azedinho e o chocolate!",
    image: "16.jpg",
    ingredients: [
      "1 lata de leite condensado",
      "1 caixa de creme de leite (200 g)",
      "1 xícara (chá) de suco concentrado de maracujá",
      "200 g de chocolate meio amargo picado",
      "1 caixa de creme de leite para a ganache",
      "Polpa de 1 maracujá para decorar (opcional)"
    ],
    steps: [
      "Bata no liquidificador o leite condensado, o creme de leite e o suco concentrado de maracujá por 3 minutos.",
      "Despeje em um refratário e leve à geladeira por 2 horas até firmar.",
      "Derreta o chocolate meio amargo e misture com a outra caixa de creme de leite até formar uma ganache lisa.",
      "Espalhe a ganache fria sobre a mousse e leve à geladeira por mais 1 hora. Decore com a polpa de maracujá se desejar."
    ],
    tip: "Sirva em taças individuais para uma apresentação ainda mais charmosa."
  },
  {
    id: 29,
    title: "Pudim de Leite Condensado Clássico",
    category: "Sobremesas",
    time: "1h 15min (+6h geladeira)",
    tagline: "Lisinho, cremoso e com aquela calda dourada irresistível!",
    image: "29.jpg",
    ingredients: [
      "1 lata de leite condensado",
      "1 medida da lata de leite integral",
      "3 ovos",
      "1 xícara (chá) de açúcar (para a calda)",
      "1/2 xícara (chá) de água quente (para a calda)"
    ],
    steps: [
      "Derreta o açúcar na forma de furo central até ficar dourado. Adicione a água quente devagar e mexa até dissolver os torrões. Reserve.",
      "No liquidificador, bata o leite condensado, o leite e os ovos por 2 minutos.",
      "Despeje na forma caramelizada, cubra com papel alumínio e asse em banho-maria a 180 °C por cerca de 55 minutos.",
      "Espere esfriar e leve à geladeira por pelo menos 6 horas antes de desenformar."
    ],
    tip: "Peneire a mistura antes de despejar na forma para garantir um pudim bem lisinho."
  },
  {
    id: 30,
    title: "Torta Holandesa na Travessa",
    category: "Sobremesas",
    time: "35 min (+4h geladeira)",
    tagline: "Creme leve, ganache brilhante e muito elogio na ceia!",
    image: "30.jpg",
    ingredients: [
      "1 pacote de biscoito maisena",
      "1 pacote de biscoito calypso (ou coberto com chocolate)",
      "200 g de manteiga sem sal",
      "1 lata de leite condensado",
      "2 caixas de creme de leite geladas",
      "1 colher (chá) de essência de baunilha",
      "200 g de chocolate meio amargo (para a cobertura)"
    ],
    steps: [
      "Bata a manteiga com o leite condensado e a baunilha até ficar bem fofo e claro. Misture uma caixa de creme de leite delicadamente.",
      "Na travessa, faça a base com o biscoito maisena e intercale camadas com o creme.",
      "Derreta o chocolate meio amargo e misture com a outra caixa de creme de leite.",
      "Cubra o creme com a ganache e decore as bordas com o biscoito coberto de chocolate. Leve à geladeira por 4 horas."
    ],
    tip: "Sirva bem geladinha para o creme ficar firme na hora de cortar."
  },
  {
    id: 31,
    title: "Panetone Trufado de Chocolate",
    category: "Sobremesas",
    time: "30 min (+2h geladeira)",
    tagline: "Transforme um panetone simples em uma sobremesa de padaria!",
    image: "31.jpg",
    ingredients: [
      "1 panetone ou chocotone (500 g)",
      "300 g de chocolate ao leite ou meio amargo",
      "1 caixa de creme de leite (200 g)",
      "2 colheres (sopa) de doce de leite ou Nutella (opcional)",
      "Raspas de chocolate ou granulado para decorar"
    ],
    steps: [
      "Derreta o chocolate e misture com o creme de leite até virar uma ganache cremosa.",
      "Retire a tampa do panetone e cave o miolo com cuidado, mantendo a casca grossa.",
      "Misture parte do miolo picado com metade da ganache (e doce de leite, se usar) e recheie o panetone.",
      "Recoloque a tampa, cubra com o restante da ganache e decore com raspas. Leve à geladeira por 2 horas."
    ],
    tip: "Fatie ainda gelado para que o recheio apareça bem bonito em cada pedaço!"
  },

  // ===================== BEBIDAS & DRINKS (13) =====================
  {
    id: 17,
    title: "Clericot de Espumante",
    category: "Bebidas & Drinks",
    badge: "Com Álcool",
    time: "15 min",
    tagline: "Refrescante, borbulhante e com a cara do Natal brasileiro!",
    image: "17.jpg",
    ingredients: [
      "1 garrafa de espumante gelado (750 ml)",
      "1 dose de licor de laranja (ou conhaque)",
      "1 maçã verde picada em cubos",
      "1 xícara (chá) de uvas verdes sem semente cortadas ao meio",
      "1 xícara (chá) de morangos fatiados",
      "1/2 xícara (chá) de abacaxi em cubinhos",
      "Bastante gelo e ramos de hortelã"
    ],
    steps: [
      "Em uma jarra grande e transparente, coloque todas as frutas picadas.",
      "Adicione o licor de laranja e bastante gelo.",
      "Complete delicadamente com o espumante bem gelado.",
      "Misture de leve com uma colher longa, finalize com hortelã e sirva imediatamente."
    ],
    tip: "Coloque o espumante apenas na hora de servir para manter o gás e as borbulhas!"
  },
  {
    id: 18,
    title: "Sangria Natalina de Vinho Tinto",
    category: "Bebidas & Drinks",
    badge: "Com Álcool",
    time: "15 min (+1h geladeira)",
    tagline: "Aromática, frutada e perfeita para brindar com a família!",
    image: "18.jpg",
    ingredients: [
      "1 garrafa de vinho tinto seco ou suave (750 ml)",
      "1 xícara (chá) de suco de laranja natural",
      "1 maçã vermelha fatiada",
      "1 laranja em rodelas",
      "1 xícara (chá) de morangos ou uvas roxas",
      "1 pau de canela",
      "2 colheres (sopa) de açúcar (opcional)",
      "Água com gás gelada e gelo para completar"
    ],
    steps: [
      "Em uma jarra, misture o vinho, o suco de laranja, o açúcar (se usar), o pau de canela e todas as frutas.",
      "Leve à geladeira por pelo menos 1 hora para as frutas soltarem sabor.",
      "Na hora de servir, adicione gelo e complete com água com gás bem gelada."
    ],
    tip: "Use taças amplas e coloque uma rodela de laranja e uma uva dentro de cada uma."
  },
  {
    id: 32,
    title: "Aperol Spritz Natalino",
    category: "Bebidas & Drinks",
    badge: "Com Álcool",
    time: "5 min",
    tagline: "Leve, vibrante e clássico para abrir a noite da ceia!",
    image: "32.jpg",
    ingredients: [
      "90 ml de espumante Prosecco ou Brut gelado",
      "60 ml de Aperol",
      "30 ml de água com gás bem gelada",
      "Bastante gelo",
      "1 rodela de laranja e 1 ramo de alecrim"
    ],
    steps: [
      "Encha uma taça de vinho grande com bastante gelo.",
      "Adicione o espumante primeiro, depois o Aperol e por último a água com gás.",
      "Misture suavemente uma única vez e decore com a rodela de laranja e o alecrim."
    ],
    tip: "Servir nessa ordem evita que a bebida perca o gás."
  },
  {
    id: 33,
    title: "Gin Tônica de Frutas Vermelhas e Alecrim",
    category: "Bebidas & Drinks",
    badge: "Com Álcool",
    time: "5 min",
    tagline: "Perfumado, elegante e lindíssimo na taça!",
    image: "33.jpg",
    ingredients: [
      "50 ml de gin",
      "150 ml de água tônica bem gelada",
      "4 morangos ou amoras fatiados",
      "1 ramo de alecrim fresco",
      "Bastante gelo"
    ],
    steps: [
      "Coloque bastante gelo em uma taça balão e junte as frutas vermelhas.",
      "Despeje o gin e complete delicadamente com a água tônica.",
      "Bata levemente o ramo de alecrim na palma da mão para liberar o aroma e coloque na taça."
    ],
    tip: "Use pedras grandes de gelo para a bebida não diluir rápido."
  },
  {
    id: 36,
    title: "Caipirinha de Frutas Vermelhas",
    category: "Bebidas & Drinks",
    badge: "Com Álcool",
    time: "10 min",
    tagline: "Colorida, refrescante e com o equilíbrio perfeito do doce e cítrico!",
    image: "36.jpg",
    ingredients: [
      "50 ml de cachaça ou vodka de boa qualidade",
      "4 morangos frescos",
      "6 amoras ou framboesas (frescas ou congeladas)",
      "Suco de 1/2 limão-taiti",
      "2 colheres (sopa) de açúcar",
      "Gelo a gosto"
    ],
    steps: [
      "Em um copo baixo e largo, coloque os morangos, as amoras, o suco de limão e o açúcar.",
      "Macere suavemente até extrair bem o suco das frutas.",
      "Adicione bastante gelo e despeje a cachaça ou vodka.",
      "Misture bem com uma colher ou agite na coqueteleira e sirva na hora."
    ],
    tip: "Se quiser um visual ainda mais natalino, decore a borda do copo com um morango e uma folha de hortelã."
  },
  {
    id: 37,
    title: "Kir Royale de Espumante",
    category: "Bebidas & Drinks",
    badge: "Com Álcool",
    time: "5 min",
    tagline: "Simples, sofisticado e perfeito para o brinde da meia-noite!",
    image: "37.jpg",
    ingredients: [
      "120 ml de espumante Brut bem gelado",
      "15 ml de licor de cassis (ou amora)",
      "1 amora ou cereja em calda para decorar (opcional)"
    ],
    steps: [
      "Coloque o licor de cassis no fundo de uma taça flûte gelada.",
      "Complete bem devagar com o espumante Brut inclinando levemente a taça para não perder o gás.",
      "Finalize com uma amora ou cereja dentro da taça e sirva imediatamente."
    ],
    tip: "Deixe as taças na geladeira por 20 minutos antes de montar o drink."
  },
  {
    id: 38,
    title: "Margarita de Limão-Siciliano",
    category: "Bebidas & Drinks",
    badge: "Com Álcool",
    time: "5 min",
    tagline: "Cítrica, vibrante e com borda de sal para quem ama drinks marcantes!",
    image: "38.jpg",
    ingredients: [
      "50 ml de tequila prata",
      "25 ml de licor de laranja (Cointreau ou Triple Sec)",
      "25 ml de suco de limão-siciliano fresco",
      "1 colher (chá) de xarope de açúcar ou mel (opcional)",
      "Sal fino e 1 rodela de limão para a borda",
      "Bastante gelo"
    ],
    steps: [
      "Passe a rodela de limão na borda da taça e encoste no sal fino para fazer a crosta.",
      "Em uma coqueteleira com gelo, coloque a tequila, o licor de laranja, o suco de limão e o xarope.",
      "Agite vigorosamente por 15 segundos até ficar bem gelado.",
      "Coe para a taça preparada e decore com uma fatia fina de limão-siciliano."
    ],
    tip: "Se preferir mais suave, sirva com pedras de gelo no copo."
  },
  {
    id: 39,
    title: "Moscow Mule Natalino",
    category: "Bebidas & Drinks",
    badge: "Com Álcool",
    time: "10 min",
    tagline: "Gengibre refrescante, toque de limão e espuma cremosa!",
    image: "39.jpg",
    ingredients: [
      "50 ml de vodka gelada",
      "25 ml de suco de limão fresco",
      "15 ml de xarope de gengibre (ou gengibre ralado com açúcar)",
      "Água com gás ou ginger beer bem gelada",
      "Espuma de gengibre pronta ou chantilly salgado (opcional)",
      "Bastante gelo, 1 rodela de limão e ramo de alecrim"
    ],
    steps: [
      "Em uma caneca de cobre ou copo alto, coloque gelo até quase a borda.",
      "Adicione a vodka, o suco de limão e o xarope de gengibre.",
      "Complete com água com gás ou ginger beer e misture suavemente.",
      "Finalize com a espuma por cima, a rodela de limão e o ramo de alecrim."
    ],
    tip: "Canecas geladas mantêm o drink muito mais refrescante durante toda a ceia."
  },
  {
    id: 40,
    title: "Vinho Quente Especial",
    category: "Bebidas & Drinks",
    badge: "Com Álcool",
    time: "25 min",
    tagline: "Perfumado com especiarias e perfeito para quem ama o sabor clássico de festa!",
    image: "40.jpg",
    ingredients: [
      "1 garrafa de vinho tinto suave ou seco (750 ml)",
      "1 xícara (chá) de água",
      "1/2 xícara (chá) de açúcar",
      "1 maçã picada em cubos",
      "1 laranja fatiada",
      "2 paus de canela",
      "4 cravos-da-índia",
      "2 rodelas de gengibre (opcional)"
    ],
    steps: [
      "Em uma panela, ferva a água com o açúcar, a canela, os cravos e o gengibre por 5 minutos para soltar bem o aroma.",
      "Abaixe o fogo, acrescente o vinho tinto, a maçã e a laranja.",
      "Aqueça por cerca de 10 minutos sem deixar ferver forte (para não evaporar todo o álcool).",
      "Sirva quente em canecas ou taças resistentes ao calor, com pedaços de maçã."
    ],
    tip: "Para uma versão aromática de verão, você também pode servir esse mesmo preparo bem gelado!"
  },
  {
    id: 19,
    title: "Ponche Natalino de Frutas",
    category: "Bebidas & Drinks",
    badge: "Sem Álcool",
    time: "15 min",
    tagline: "Colorido, doce na medida certa e liberado para todo mundo!",
    image: "19.jpg",
    ingredients: [
      "500 ml de suco de uva integral gelado (ou suco de cranberry)",
      "500 ml de suco de laranja natural gelado",
      "500 ml de guaraná ou refrigerante de limão bem gelado",
      "1 maçã em cubinhos",
      "1 laranja em rodelas",
      "1/2 xícara (chá) de morangos fatiados",
      "Gelo a gosto e folhas de hortelã"
    ],
    steps: [
      "Em uma suqueira ou jarra grande, coloque as frutas picadas e bastante gelo.",
      "Despeje o suco de laranja e o suco de uva, misturando bem.",
      "Na hora de servir, complete com o refrigerante bem gelado.",
      "Decore com folhas frescas de hortelã."
    ],
    tip: "Congele uvas sem semente e use no lugar de parte do gelo para gelar sem aguardar a bebida!"
  },
  {
    id: 20,
    title: "Soda Italiana de Cranberry e Limão",
    category: "Bebidas & Drinks",
    badge: "Sem Álcool",
    time: "10 min",
    tagline: "Leve, elegante e super refrescante para a ceia!",
    image: "20.jpg",
    ingredients: [
      "100 ml de suco ou xarope de cranberry (ou groselha/frutas vermelhas)",
      "Suco de 1/2 limão-siciliano",
      "200 ml de água com gás bem gelada",
      "Gelo a gosto",
      "Rodelas de limão e ramo de alecrim para decorar"
    ],
    steps: [
      "Encha um copo alto ou taça com bastante gelo.",
      "Adicione o suco/xarope de cranberry e o suco de limão-siciliano.",
      "Complete devagar com a água com gás bem gelada.",
      "Decore com uma rodela de limão e um raminho de alecrim."
    ],
    tip: "Para um efeito em degradê lindo, despeje a água com gás bem devagar sobre o gelo."
  },
  {
    id: 34,
    title: "Mojito de Morango Sem Álcool",
    category: "Bebidas & Drinks",
    badge: "Sem Álcool",
    time: "10 min",
    tagline: "Muito refrescante, cheiroso e ótimo para toda a família!",
    image: "34.jpg",
    ingredients: [
      "5 morangos maduros picados",
      "Suco de 1 limão-taiti",
      "8 folhas de hortelã fresca",
      "1 colher (sopa) de açúcar ou mel",
      "Água com gás gelada para completar",
      "Gelo a gosto"
    ],
    steps: [
      "Em um copo alto, macere levemente os morangos, as folhas de hortelã, o açúcar e o suco de limão.",
      "Encha o copo com gelo.",
      "Complete com água com gás bem gelada, misture delicadamente e decore com um morango na borda."
    ],
    tip: "Não esmague demais a hortelã para não deixar gosto amargo."
  },
  {
    id: 35,
    title: "Coquetel Cremoso de Coco e Abacaxi",
    category: "Bebidas & Drinks",
    badge: "Sem Álcool",
    time: "10 min",
    tagline: "Estilo piña colada sem álcool, cremoso e geladíssimo!",
    image: "35.jpg",
    ingredients: [
      "200 ml de leite de coco gelado",
      "300 ml de suco de abacaxi gelado",
      "1/2 lata de leite condensado (a gosto)",
      "1 xícara (chá) de gelo",
      "Pedaços de abacaxi para decorar"
    ],
    steps: [
      "Coloque o leite de coco, o suco de abacaxi, o leite condensado e o gelo no liquidificador.",
      "Bata até ficar bem cremoso e aerado.",
      "Sirva imediatamente em taças altas decoradas com um triângulo de abacaxi."
    ],
    tip: "Se quiser, você também pode adicionar uma dose de rum branco para fazer a versão com álcool."
  }
];

let currentCategory = "Todas";
let currentSubFilter = "Todos";
let searchQuery = "";
let onlyFavorites = false;
let currentRecipeId = null;

let favorites = JSON.parse(localStorage.getItem("seuNatalino_favs") || "[]");
let shoppingList = JSON.parse(localStorage.getItem("seuNatalino_shop") || "[]");

function saveState() {
  localStorage.setItem("seuNatalino_favs", JSON.stringify(favorites));
  localStorage.setItem("seuNatalino_shop", JSON.stringify(shoppingList));
  updateBadges();
}

function updateBadges() {
  document.getElementById("fav-count").textContent = favorites.length;
  document.getElementById("shopping-badge").textContent = shoppingList.length;

  const favIcon = document.getElementById("fav-header-icon");
  const favBtn = document.getElementById("fav-filter-btn");
  if (onlyFavorites) {
    favIcon.setAttribute("fill", "#102C70");
    favBtn.classList.add("ring-2", "ring-gold", "bg-pastel");
  } else {
    favIcon.setAttribute("fill", favorites.length > 0 ? "#65B5E8" : "none");
    favBtn.classList.remove("ring-2", "ring-gold", "bg-pastel");
  }
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  document.getElementById("toast-message").textContent = msg;
  toast.classList.remove("hidden");
  toast.classList.add("flex");
  clearTimeout(window.toastTimeout);
  window.toastTimeout = setTimeout(() => {
    toast.classList.add("hidden");
    toast.classList.remove("flex");
  }, 2800);
}

function getCategoryVisual(category, badge) {
  if (category === "Pratos Principais") {
    return { gradient: "linear-gradient(135deg, #b45309, #ea580c, #b91c1c)", icon: "🍖" };
  }
  if (category === "Acompanhamentos") {
    return badge === "Patê"
      ? { gradient: "linear-gradient(135deg, #eab308, #f59e0b, #ea580c)", icon: "🥖" }
      : { gradient: "linear-gradient(135deg, #059669, #16a34a, #0f766e)", icon: "🥗" };
  }
  if (category === "Sobremesas") {
    return { gradient: "linear-gradient(135deg, #f43f5e, #db2777, #d97706)", icon: "🍰" };
  }
  if (category === "Bebidas & Drinks") {
    return badge === "Sem Álcool"
      ? { gradient: "linear-gradient(135deg, #06b6d4, #0284c7, #1d4ed8)", icon: "🍹" }
      : { gradient: "linear-gradient(135deg, #9333ea, #c026d3, #e11d48)", icon: "🥂" };
  }
  return { gradient: "linear-gradient(135deg, #102C70, #65B5E8)", icon: "🎄" };
}

function renderRecipes() {
  const grid = document.getElementById("recipes-grid");
  const emptyState = document.getElementById("empty-state");
  const counter = document.getElementById("results-counter");
  const filterTag = document.getElementById("active-filter-tag");
  const filterLabel = document.getElementById("filter-label");

  const filtered = recipes.filter(r => {
    const matchCat = currentCategory === "Todas" || r.category === currentCategory;
    const matchSub = currentSubFilter === "Todos" || r.badge === currentSubFilter;
    const matchFav = !onlyFavorites || favorites.includes(r.id);
    const q = searchQuery.trim().toLowerCase();
    const matchSearch =
      !q ||
      r.title.toLowerCase().includes(q) ||
      r.tagline.toLowerCase().includes(q) ||
      (r.badge && r.badge.toLowerCase().includes(q)) ||
      r.ingredients.some(ing => ing.toLowerCase().includes(q));
    return matchCat && matchSub && matchFav && matchSearch;
  });

  if (filtered.length === recipes.length && !onlyFavorites && !searchQuery && currentCategory === "Todas") {
    counter.innerHTML = `Exibindo todas as <span class="text-navy font-extrabold">${recipes.length} receitas</span> natalinas`;
    filterTag.classList.add("hidden");
    filterTag.classList.remove("flex");
  } else {
    counter.innerHTML = `Exibindo <span class="text-navy font-extrabold">${filtered.length}</span> de ${recipes.length} receitas`;
    const labels = [];
    if (currentCategory !== "Todas") labels.push(currentCategory);
    if (currentSubFilter !== "Todos") labels.push(currentSubFilter);
    if (onlyFavorites) labels.push("Favoritas ♥");
    if (searchQuery) labels.push(`"${searchQuery}"`);
    filterLabel.textContent = labels.join(" • ");
    filterTag.classList.remove("hidden");
    filterTag.classList.add("flex");
  }

  if (filtered.length === 0) {
    grid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  grid.innerHTML = filtered
    .map(r => {
      const isFav = favorites.includes(r.id);
      let badgeClass = "bg-sky text-warmwhite";
      if (r.badge === "Com Álcool") badgeClass = "bg-gold text-navy";
      if (r.badge === "Patê") badgeClass = "bg-pastel text-navy";

      const badgeHtml = r.badge
        ? `<span class="absolute bottom-3 left-3 px-3 py-1 rounded-full ${badgeClass} text-[11px] font-extrabold shadow-sm">${r.badge}</span>`
        : "";

      const visual = getCategoryVisual(r.category, r.badge);

      return `
      <article class="bg-warmwhite rounded-3xl recipe-card-border overflow-hidden flex flex-col justify-between group">
        <div>
          <div class="relative h-52 overflow-hidden cursor-pointer flex items-center justify-center" style="background: ${visual.gradient};" onclick="openRecipeModal(${r.id})">
            <span class="text-7xl drop-shadow-lg group-hover:scale-110 transition-transform duration-300 select-none">
              ${visual.icon}
            </span>
            <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-navy/90 text-warmwhite text-xs font-extrabold shadow-sm">
              ${r.category}
            </span>
            ${badgeHtml}
            <button 
              onclick="event.stopPropagation(); toggleFavorite(${r.id})" 
              class="absolute top-3 right-3 w-9 h-9 rounded-full bg-warmwhite/95 hover:bg-warmwhite text-navy border border-pastel shadow-sm flex items-center justify-center text-lg transition-transform hover:scale-110"
              title="${isFav ? 'Remover dos favoritos' : 'Favoritar receita'}"
            >
              ${isFav ? '<span class="text-sky">♥</span>' : '<span class="text-navy/60">♡</span>'}
            </button>
          </div>

          <div class="p-6 pb-4">
            <div class="flex items-center gap-2 text-xs font-bold text-sky mb-1.5">
              <span>⏱ ${r.time}</span>
              <span>•</span>
              <span>${r.ingredients.length} ingredientes</span>
            </div>
            <h3 onclick="openRecipeModal(${r.id})" class="font-script text-3xl text-navy hover:text-sky transition-colors cursor-pointer leading-snug mb-2">
              ${r.title}
            </h3>
            <p class="text-sm text-navy/75 italic line-clamp-2">
              "${r.tagline}"
            </p>
          </div>
        </div>

        <div class="px-6 pb-6 pt-2 flex items-center gap-2">
          <button onclick="openRecipeModal(${r.id})" class="flex-1 py-2.5 px-4 rounded-full bg-navy hover:bg-sky text-warmwhite font-extrabold text-sm transition-colors shadow-sm">
            Ver Receita
          </button>
          <button onclick="quickAddRecipeToShopping(${r.id})" class="p-2.5 rounded-full bg-ice hover:bg-gold/40 text-navy border border-pastel transition-colors" title="Adicionar ingredientes à lista">
            🛒
          </button>
        </div>
      </article>
    `;
    })
    .join("");
}

function setCategory(cat) {
  currentCategory = cat;
  currentSubFilter = "Todos";

  const subBar = document.getElementById("drink-subfilters");
  if (subBar) {
    subBar.classList.toggle("hidden", cat !== "Bebidas & Drinks");
    subBar.classList.toggle("flex", cat === "Bebidas & Drinks");
  }

  document.querySelectorAll(".sub-btn").forEach(btn => {
    const active = btn.dataset.sub === "Todos";
    btn.classList.toggle("bg-navy", active);
    btn.classList.toggle("text-warmwhite", active);
    btn.classList.toggle("bg-warmwhite", !active);
    btn.classList.toggle("text-navy", !active);
  });

  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });
  renderRecipes();
}

function setSubFilter(sub) {
  currentSubFilter = sub;
  document.querySelectorAll(".sub-btn").forEach(btn => {
    const active = btn.dataset.sub === sub;
    btn.classList.toggle("bg-navy", active);
    btn.classList.toggle("text-warmwhite", active);
    btn.classList.toggle("bg-warmwhite", !active);
    btn.classList.toggle("text-navy", !active);
  });
  renderRecipes();
}

function openRandomRecipe() {
  const pool = recipes.filter(r => {
    const matchCat = currentCategory === "Todas" || r.category === currentCategory;
    const matchSub = currentSubFilter === "Todos" || r.badge === currentSubFilter;
    return matchCat && matchSub;
  });

  if (pool.length === 0) return;
  const random = pool[Math.floor(Math.random() * pool.length)];
  openRecipeModal(random.id);
  showToast(`Sorteada: ${random.title} 🎉`);
}

function toggleFavoritesFilter() {
  onlyFavorites = !onlyFavorites;
  updateBadges();
  renderRecipes();
}

function clearSearch() {
  searchQuery = "";
  const input = document.getElementById("search-input");
  input.value = "";
  document.getElementById("clear-search").classList.add("hidden");
  renderRecipes();
}

function resetFilters(e) {
  if (e) e.preventDefault();
  currentCategory = "Todas";
  currentSubFilter = "Todos";
  searchQuery = "";
  onlyFavorites = false;

  const subBar = document.getElementById("drink-subfilters");
  if (subBar) {
    subBar.classList.add("hidden");
    subBar.classList.remove("flex");
  }

  document.getElementById("search-input").value = "";
  document.getElementById("clear-search").classList.add("hidden");
  document.querySelectorAll(".cat-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.cat === "Todas");
  });
  updateBadges();
  renderRecipes();
}

function toggleFavorite(id) {
  const idx = favorites.indexOf(id);
  if (idx > -1) {
    favorites.splice(idx, 1);
    showToast("Receita removida dos favoritos");
  } else {
    favorites.push(id);
    showToast("Receita salva nos favoritos ♥");
  }
  saveState();
  renderRecipes();
  if (currentRecipeId === id) updateModalFavoriteBtn();
}

function toggleCurrentRecipeFavorite() {
  if (currentRecipeId) toggleFavorite(currentRecipeId);
}

function updateModalFavoriteBtn() {
  const isFav = favorites.includes(currentRecipeId);
  const btn = document.getElementById("modal-fav-btn");
  const heart = document.getElementById("modal-fav-heart");
  const label = document.getElementById("modal-fav-label");
  if (isFav) {
    btn.className = "px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border-2 border-sky bg-ice text-navy transition-all flex items-center gap-1.5";
    heart.textContent = "♥";
    heart.className = "text-sky";
    label.textContent = "Favoritada";
  } else {
    btn.className = "px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border-2 border-pastel bg-warmwhite hover:bg-ice text-navy transition-all flex items-center gap-1.5";
    heart.textContent = "♡";
    heart.className = "text-navy";
    label.textContent = "Favoritar";
  }
}

function openRecipeModal(id) {
  const recipe = recipes.find(r => r.id === id);
  if (!recipe) return;
  currentRecipeId = id;

  document.getElementById("modal-category").textContent = recipe.badge
    ? `${recipe.category} • ${recipe.badge}`
    : recipe.category;
  document.getElementById("modal-time").textContent = `⏱ ${recipe.time}`;
  document.getElementById("modal-title").textContent = recipe.title;
  document.getElementById("modal-tagline-text").textContent = recipe.tagline;

  const ingList = document.getElementById("modal-ingredients");
  ingList.innerHTML = recipe.ingredients
    .map(
      ing => `
      <li class="flex items-start gap-2.5 cursor-pointer select-none group" onclick="this.classList.toggle('line-through'); this.classList.toggle('opacity-50')">
        <span class="w-5 h-5 rounded-md border-2 border-sky bg-warmwhite flex-shrink-0 mt-0.5 flex items-center justify-center text-xs text-sky font-extrabold group-hover:bg-ice">✓</span>
        <span>${ing}</span>
      </li>
    `
    )
    .join("");

  const stepsList = document.getElementById("modal-steps");
  stepsList.innerHTML = recipe.steps
    .map(
      (step, idx) => `
      <li class="flex items-start gap-3.5">
        <span class="w-7 h-7 rounded-full bg-sky text-warmwhite font-extrabold text-sm flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
          ${idx + 1}
        </span>
        <p>${step}</p>
      </li>
    `
    )
    .join("");

  const tipBox = document.getElementById("modal-tip-box");
  if (recipe.tip) {
    document.getElementById("modal-tip-text").textContent = recipe.tip;
    tipBox.classList.remove("hidden");
  } else {
    tipBox.classList.add("hidden");
  }

  updateModalFavoriteBtn();

  const modal = document.getElementById("recipe-modal");
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeRecipeModal() {
  document.getElementById("recipe-modal").classList.add("hidden");
  document.body.style.overflow = "";
  currentRecipeId = null;
}

function closeModalOnBackdrop(e) {
  if (e.target.id === "recipe-modal") closeRecipeModal();
}

function copyRecipeText() {
  const r = recipes.find(item => item.id === currentRecipeId);
  if (!r) return;
  const text = `🎄 *${r.title}* — Armazém Seu Natalino\n⏱ ${r.time}\n\n*Ingredientes:*\n${r.ingredients.map(i => `• ${i}`).join("\n")}\n\n*Modo de Preparo:*\n${r.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}${r.tip ? `\n\n★ Dica: ${r.tip}` : ""}`;
  navigator.clipboard.writeText(text);
  showToast("Receita copiada para a área de transferência!");
}

// Lista de Compras
function toggleShoppingDrawer(open) {
  const drawer = document.getElementById("shopping-drawer");
  if (open) {
    renderShoppingList();
    drawer.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  } else {
    drawer.classList.add("hidden");
    document.body.style.overflow = "";
  }
}

function closeDrawerOnBackdrop(e) {
  if (e.target.id === "shopping-drawer") toggleShoppingDrawer(false);
}

function quickAddRecipeToShopping(id) {
  const r = recipes.find(item => item.id === id);
  if (!r) return;
  r.ingredients.forEach(ing => {
    shoppingList.push({ id: Date.now() + Math.random(), text: ing, recipe: r.title, done: false });
  });
  saveState();
  showToast(`${r.ingredients.length} ingredientes adicionados à lista!`);
}

function addAllIngredientsToShopping() {
  if (currentRecipeId) quickAddRecipeToShopping(currentRecipeId);
}

function addManualShoppingItem(e) {
  e.preventDefault();
  const input = document.getElementById("manual-item-input");
  const val = input.value.trim();
  if (!val) return;
  shoppingList.unshift({ id: Date.now(), text: val, recipe: "Item extra", done: false });
  input.value = "";
  saveState();
  renderShoppingList();
}

function toggleShoppingItem(id) {
  const item = shoppingList.find(i => i.id === id);
  if (item) {
    item.done = !item.done;
    saveState();
    renderShoppingList();
  }
}

function removeShoppingItem(id) {
  shoppingList = shoppingList.filter(i => i.id !== id);
  saveState();
  renderShoppingList();
}

function clearCompletedShopping() {
  shoppingList = shoppingList.filter(i => !i.done);
  saveState();
  renderShoppingList();
  showToast("Itens marcados removidos");
}

function clearAllShopping() {
  shoppingList = [];
  saveState();
  renderShoppingList();
  showToast("Lista de compras esvaziada");
}

function copyShoppingList() {
  if (shoppingList.length === 0) {
    showToast("Sua lista de compras está vazia");
    return;
  }
  const text = `🛒 *Lista de Compras de Natal — Armazém Seu Natalino*\n\n${shoppingList.map(i => `${i.done ? "☑" : "☐"} ${i.text}`).join("\n")}`;
  navigator.clipboard.writeText(text);
  showToast("Lista de compras copiada!");
}

function renderShoppingList() {
  const container = document.getElementById("shopping-list-container");
  if (shoppingList.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12 px-4">
        <div class="text-4xl mb-3">🛍️</div>
        <p class="font-bold text-navy text-sm">Sua lista está vazia</p>
        <p class="text-xs text-navy/65 mt-1">Abra uma receita e clique em "Adicionar à Lista de Compras" ou digite um item acima.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = shoppingList
    .map(
      item => `
      <div class="flex items-center justify-between gap-3 p-3 rounded-2xl bg-warmwhite border border-pastel shadow-xs ${item.done ? "opacity-60" : ""}">
        <label class="flex items-start gap-3 cursor-pointer flex-grow">
          <input type="checkbox" ${item.done ? "checked" : ""} onchange="toggleShoppingItem(${item.id})" class="mt-1 w-4 h-4 accent-navy rounded cursor-pointer" />
          <div>
            <span class="block text-sm font-bold text-navy ${item.done ? "line-through" : ""}">${item.text}</span>
            <span class="block text-[11px] font-semibold text-sky">${item.recipe}</span>
          </div>
        </label>
        <button onclick="removeShoppingItem(${item.id})" class="text-navy/40 hover:text-red-600 text-xs font-bold px-1.5 py-1" title="Remover">✕</button>
      </div>
    `
    )
    .join("");
}

// Eventos iniciais
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("clear-search");
  const backBtn = document.getElementById("back-to-top");

  searchInput.addEventListener("input", e => {
    searchQuery = e.target.value;
    clearBtn.classList.toggle("hidden", searchQuery.length === 0);
    renderRecipes();
  });

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      backBtn.classList.remove("hidden");
      backBtn.classList.add("flex");
    } else {
      backBtn.classList.add("hidden");
      backBtn.classList.remove("flex");
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeRecipeModal();
      toggleShoppingDrawer(false);
    }
  });

  updateBadges();
  renderRecipes();
});
