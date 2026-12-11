
    // Banco de Dados Fiel das 9 Receitas do Armazém Seu Natalino
    const RECIPES = [
      {
        id: 1,
        title: "Pernil com Abacaxi",
        category: "Pratos Principais",
        time: "2h forno + 12h marinada",
        servings: "8 a 10 porções",
        tagline: "Uma receita deliciosa para deixar seu Natal ainda mais especial!",
        tip: null,
        accentEmoji: "🍍",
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
        ]
      },
      {
        id: 2,
        title: "Lombo Natalino",
        category: "Pratos Principais",
        time: "1h30 forno + 2h marinada",
        servings: "6 a 8 porções",
        tagline: "Sabor e carinho em cada fatia!",
        tip: null,
        accentEmoji: "🍖",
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
        ]
      },
      {
        id: 3,
        title: "Farofa Natalina",
        category: "Acompanhamentos",
        time: "25 minutos",
        servings: "8 porções",
        tagline: "Uma farofa especial para um Natal ainda mais feliz!",
        tip: null,
        accentEmoji: "🥗",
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
        ]
      },
      {
        id: 4,
        title: "Pernil na Cerveja Preta",
        category: "Pratos Principais",
        time: "2h30 forno + 4h marinada",
        servings: "8 a 10 porções",
        tagline: "Maciez e um sabor incrível para o seu Natal!",
        tip: null,
        accentEmoji: "🍺",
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
        ]
      },
      {
        id: 5,
        title: "Pavê de Panetone",
        category: "Sobremesas",
        time: "30 min + 4h geladeira",
        servings: "8 porções",
        tagline: "Uma sobremesa natalina fácil, deliciosa e encantadora!",
        tip: "Use panetone com frutas cristalizadas para um sabor ainda mais natalino!",
        accentEmoji: "🍰",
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
        ]
      },
      {
        id: 6,
        title: "Bombom na Travessa com Morangos",
        category: "Sobremesas",
        time: "25 min + 3h geladeira",
        servings: "8 a 10 porções",
        tagline: "Uma sobremesa fácil, cremosa e irresistível para o seu Natal!",
        tip: "Decore com morangos, raspas de chocolate ou o que preferir!",
        accentEmoji: "🍓",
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
        ]
      },
      {
        id: 7,
        title: "Bombom na Travessa Clássico",
        category: "Sobremesas",
        time: "20 min + 2h geladeira",
        servings: "8 porções",
        tagline: "Uma sobremesa deliciosa para deixar o seu Natal ainda mais doce!",
        tip: null,
        accentEmoji: "🍫",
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
        ]
      },
      {
        id: 8,
        title: "Sobremesa de Natal com Uva Verde",
        category: "Sobremesas",
        time: "15 min + 2h geladeira",
        servings: "8 porções",
        tagline: "Uma sobremesa leve, refrescante e perfeita para as festas!",
        tip: "Sirva bem geladinha e surpreenda sua família neste Natal!",
        accentEmoji: "🍇",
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
        ]
      },
      {
        id: 9,
        title: "Bombom na Travessa com Uva Verde",
        category: "Sobremesas",
        time: "25 min + 3h geladeira",
        servings: "8 a 10 porções",
        tagline: "Uma sobremesa fácil, cremosa e irresistível!",
        tip: null,
        accentEmoji: "🍨",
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
        ]
      }
    ];

    // Estado da Aplicação
    let state = {
      selectedCategory: 'Todas',
      searchQuery: '',
      onlyFavorites: false,
      favorites: JSON.parse(localStorage.getItem('natalino_favs') || '[]'),
      checkedIngredients: JSON.parse(localStorage.getItem('natalino_checked_ing') || '{}'),
      shoppingList: JSON.parse(localStorage.getItem('natalino_shopping') || '[]'),
      activeRecipeId: null
    };

    // Salvar no LocalStorage
    function saveState() {
      localStorage.setItem('natalino_favs', JSON.stringify(state.favorites));
      localStorage.setItem('natalino_checked_ing', JSON.stringify(state.checkedIngredients));
      localStorage.setItem('natalino_shopping', JSON.stringify(state.shoppingList));
      updateCounters();
    }

    // Atualizar contadores de Favoritos e Lista de Compras
    function updateCounters() {
      document.getElementById('fav-count').textContent = state.favorites.length;
      const favIcon = document.getElementById('fav-header-icon');
      if (state.onlyFavorites) {
        favIcon.setAttribute('fill', '#102C70');
        document.getElementById('fav-filter-btn').classList.add('bg-gold', 'border-navy');
      } else {
        favIcon.setAttribute('fill', state.favorites.length > 0 ? '#65B5E8' : 'none');
        document.getElementById('fav-filter-btn').classList.remove('bg-gold', 'border-navy');
      }

      const pendingCount = state.shoppingList.filter(i => !i.done).length;
      document.getElementById('shopping-badge').textContent = pendingCount;
    }

    // Exibir Notificação Toast
    let toastTimeout;
    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toast-message').textContent = msg;
      toast.classList.remove('hidden');
      toast.classList.add('flex');
      clearTimeout(toastTimeout);
      toastTimeout = setTimeout(() => {
        toast.classList.add('hidden');
        toast.classList.remove('flex');
      }, 2800);
    }

    // Ilustração SVG Temática para cada Receita (evita imagens quebradas e mantém 100% da identidade azul/dourado)
    function getRecipeIllustration(recipe) {
      const isMeat = recipe.category === 'Pratos Principais';
      const isSide = recipe.category === 'Acompanhamentos';
      
      if (isMeat) {
        return `
          <svg viewBox="0 0 240 120" class="w-full h-32">
            <ellipse cx="120" cy="96" rx="88" ry="14" fill="#D9EEFC" stroke="#102C70" stroke-width="2"/>
            <path d="M55 86 C55 52, 165 46, 178 76 C182 86, 170 92, 152 92 L72 92 C60 92, 55 90, 55 86 Z" fill="#F3C96B" stroke="#102C70" stroke-width="2.2"/>
            <path d="M88 56 Q96 74 88 92 M112 53 Q120 74 112 92 M136 55 Q144 74 136 92" stroke="#102C70" stroke-width="2" fill="none"/>
            <circle cx="176" cy="76" r="10" fill="#FFFDF8" stroke="#102C70" stroke-width="2"/>
            <circle cx="176" cy="76" r="4" fill="#65B5E8"/>
            <path d="M44 86 Q56 76 66 86 Q56 94 44 86 Z" fill="#65B5E8" stroke="#102C70" stroke-width="1.5"/>
            <path d="M174 88 Q186 78 196 88 Q186 96 174 88 Z" fill="#65B5E8" stroke="#102C70" stroke-width="1.5"/>
          </svg>
        `;
      } else if (isSide) {
        return `
          <svg viewBox="0 0 240 120" class="w-full h-32">
            <path d="M52 68 Q120 32 188 68 Z" fill="#F3C96B" stroke="#102C70" stroke-width="2.2"/>
            <path d="M46 68 L194 68 C188 96, 160 104, 120 104 C80 104, 52 96, 46 68 Z" fill="#D9EEFC" stroke="#102C70" stroke-width="2.2"/>
            <circle cx="95" cy="56" r="4" fill="#102C70"/>
            <circle cx="122" cy="50" r="4.5" fill="#102C70"/>
            <circle cx="145" cy="57" r="4" fill="#102C70"/>
            <path d="M112 45 Q120 35 128 45" stroke="#65B5E8" stroke-width="3" fill="none" stroke-linecap="round"/>
          </svg>
        `;
      } else {
        // Sobremesas na Travessa
        return `
          <svg viewBox="0 0 240 120" class="w-full h-32">
            <rect x="56" y="48" width="128" height="48" rx="12" fill="#FFFDF8" stroke="#102C70" stroke-width="2.2"/>
            <path d="M58 64 Q89 58 120 64 T182 64" stroke="#65B5E8" stroke-width="5" fill="none"/>
            <path d="M58 78 Q89 72 120 78 T182 78" stroke="#F3C96B" stroke-width="5" fill="none"/>
            <circle cx="105" cy="43" r="7" fill="#65B5E8" stroke="#102C70" stroke-width="1.8"/>
            <circle cx="120" cy="40" r="8" fill="#F3C96B" stroke="#102C70" stroke-width="1.8"/>
            <circle cx="135" cy="43" r="7" fill="#65B5E8" stroke="#102C70" stroke-width="1.8"/>
            <path d="M46 98 L194 98" stroke="#A9D8F2" stroke-width="4" stroke-linecap="round"/>
          </svg>
        `;
      }
    }

    // Renderizar Grade de Receitas
    function renderRecipes() {
      const grid = document.getElementById('recipes-grid');
      const emptyState = document.getElementById('empty-state');
      const counter = document.getElementById('results-counter');
      const filterTag = document.getElementById('active-filter-tag');
      const filterLabel = document.getElementById('filter-label');

      const query = state.searchQuery.trim().toLowerCase();

      const filtered = RECIPES.filter(recipe => {
        const matchesCategory = state.selectedCategory === 'Todas' || recipe.category === state.selectedCategory;
        const matchesFav = !state.onlyFavorites || state.favorites.includes(recipe.id);
        const matchesQuery = !query || 
          recipe.title.toLowerCase().includes(query) ||
          recipe.tagline.toLowerCase().includes(query) ||
          recipe.ingredients.some(ing => ing.toLowerCase().includes(query));
        return matchesCategory && matchesFav && matchesQuery;
      });

      // Atualizar contador e tag de filtro
      counter.innerHTML = `Exibindo <span class="text-navy font-extrabold">${filtered.length}</span> ${filtered.length === 1 ? 'receita' : 'receitas'}`;
      
      if (state.selectedCategory !== 'Todas' || query || state.onlyFavorites) {
        filterTag.classList.remove('hidden');
        filterTag.classList.add('flex');
        let parts = [];
        if (state.selectedCategory !== 'Todas') parts.push(state.selectedCategory);
        if (state.onlyFavorites) parts.push('Favoritas');
        if (query) parts.push(`"${state.searchQuery}"`);
        filterLabel.textContent = parts.join(' • ');
      } else {
        filterTag.classList.add('hidden');
        filterTag.classList.remove('flex');
      }

      if (filtered.length === 0) {
        grid.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
      }

      emptyState.classList.add('hidden');
      grid.innerHTML = filtered.map(recipe => {
        const isFav = state.favorites.includes(recipe.id);
        return `
          <article class="bg-warmwhite rounded-3xl recipe-card-border shadow-card flex flex-col justify-between overflow-hidden group">
            <div>
              <!-- Topo Decorativo do Card -->
              <div class="bg-gradient-to-b from-ice/80 to-warmwhite pt-4 px-5 pb-2 relative">
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="px-3 py-1 rounded-full bg-ice text-navy border border-pastel text-xs font-extrabold">
                    ${recipe.category}
                  </span>
                  <button 
                    onclick="toggleFavorite(event, ${recipe.id})" 
                    class="w-9 h-9 rounded-full bg-warmwhite hover:bg-ice border border-pastel flex items-center justify-center transition-transform active:scale-90"
                    title="${isFav ? 'Remover dos favoritos' : 'Salvar nos favoritos'}"
                  >
                    <svg class="w-5 h-5 ${isFav ? 'text-sky fill-sky' : 'text-navy/60'}" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                    </svg>
                  </button>
                </div>

                <!-- Ilustração Temática do Prato -->
                <div class="cursor-pointer py-1 transition-transform duration-300 group-hover:scale-105" onclick="openRecipeModal(${recipe.id})">
                  ${getRecipeIllustration(recipe)}
                </div>
              </div>

              <!-- Corpo do Card -->
              <div class="px-6 pt-2 pb-4 text-center">
                <h3 onclick="openRecipeModal(${recipe.id})" class="font-script text-3xl text-navy cursor-pointer group-hover:text-sky transition-colors leading-tight">
                  ${recipe.title}
                </h3>
                
                <!-- Ornamento coração -->
                <div class="flex items-center justify-center gap-2 my-2">
                  <span class="h-[1.5px] w-8 bg-pastel"></span>
                  <span class="text-sky text-xs">♥</span>
                  <span class="h-[1.5px] w-8 bg-pastel"></span>
                </div>

                <p class="text-xs sm:text-sm text-navy/80 italic font-medium line-clamp-2 mb-4">
                  "${recipe.tagline}"
                </p>

                <!-- Metadados (Tempo e Ingredientes) -->
                <div class="flex items-center justify-center gap-3 text-xs font-bold text-navy/75 bg-ice/50 py-2 px-3 rounded-2xl border border-pastel/60">
                  <span class="flex items-center gap-1">⏱ ${recipe.time}</span>
                  <span class="text-pastel">|</span>
                  <span class="flex items-center gap-1">🥣 ${recipe.ingredients.length} itens</span>
                </div>
              </div>
            </div>

            <!-- Rodapé do Card -->
            <div class="px-6 pb-6 pt-2">
              <button 
                onclick="openRecipeModal(${recipe.id})" 
                class="w-full py-3 px-5 rounded-full bg-sky hover:bg-navy text-warmwhite font-extrabold text-sm transition-all shadow-sm flex items-center justify-center gap-2 group-hover:shadow-md"
              >
                <span>Ver Receita Completa</span>
                <span class="transition-transform group-hover:translate-x-1">→</span>
              </button>
            </div>
          </article>
        `;
      }).join('');
    }

    // Filtros de Categoria e Busca
    function setCategory(cat) {
      state.selectedCategory = cat;
      document.querySelectorAll('.cat-btn').forEach(btn => {
        if (btn.dataset.cat === cat) {
          btn.classList.remove('bg-warmwhite', 'text-navy', 'border-pastel');
          btn.classList.add('bg-navy', 'text-warmwhite', 'border-navy', 'shadow-sm');
        } else {
          btn.classList.add('bg-warmwhite', 'text-navy', 'border-pastel');
          btn.classList.remove('bg-navy', 'text-warmwhite', 'border-navy', 'shadow-sm');
        }
      });
      renderRecipes();
    }

    document.getElementById('search-input').addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      const clearBtn = document.getElementById('clear-search');
      if (state.searchQuery.length > 0) {
        clearBtn.classList.remove('hidden');
      } else {
        clearBtn.classList.add('hidden');
      }
      renderRecipes();
    });

    function clearSearch() {
      state.searchQuery = '';
      document.getElementById('search-input').value = '';
      document.getElementById('clear-search').classList.add('hidden');
      renderRecipes();
    }

    function toggleFavoritesFilter() {
      state.onlyFavorites = !state.onlyFavorites;
      updateCounters();
      renderRecipes();
    }

    function resetFilters(e) {
      if (e) e.preventDefault();
      state.selectedCategory = 'Todas';
      state.searchQuery = '';
      state.onlyFavorites = false;
      document.getElementById('search-input').value = '';
      document.getElementById('clear-search').classList.add('hidden');
      setCategory('Todas');
      updateCounters();
    }

    // Favoritar Receita
    function toggleFavorite(event, id) {
      if (event) event.stopPropagation();
      const index = state.favorites.indexOf(id);
      if (index === -1) {
        state.favorites.push(id);
        showToast('Receita salva nos seus favoritos! ♥');
      } else {
        state.favorites.splice(index, 1);
        showToast('Receita removida dos favoritos.');
      }
      saveState();
      renderRecipes();
      if (state.activeRecipeId === id) {
        updateModalFavoriteButton(id);
      }
    }

    function toggleCurrentRecipeFavorite() {
      if (state.activeRecipeId) {
        toggleFavorite(null, state.activeRecipeId);
      }
    }

    function updateModalFavoriteButton(id) {
      const isFav = state.favorites.includes(id);
      const btn = document.getElementById('modal-fav-btn');
      const heart = document.getElementById('modal-fav-heart');
      const label = document.getElementById('modal-fav-label');

      if (isFav) {
        btn.className = 'px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border-2 border-navy bg-navy text-warmwhite transition-all flex items-center gap-1.5';
        heart.textContent = '♥';
        heart.className = 'text-gold';
        label.textContent = 'Favoritada';
      } else {
        btn.className = 'px-4 py-2 rounded-full text-xs sm:text-sm font-extrabold border-2 border-pastel bg-warmwhite hover:bg-ice text-navy transition-all flex items-center gap-1.5';
        heart.textContent = '♡';
        heart.className = 'text-sky';
        label.textContent = 'Favoritar';
      }
    }

    // Modal de Receita Completa
    function openRecipeModal(id) {
      const recipe = RECIPES.find(r => r.id === id);
      if (!recipe) return;

      state.activeRecipeId = id;
      document.getElementById('modal-category').textContent = recipe.category;
      document.getElementById('modal-time').textContent = `⏱ ${recipe.time} • ${recipe.servings}`;
      document.getElementById('modal-title').textContent = recipe.title;
      document.getElementById('modal-tagline-text').textContent = recipe.tagline;

      updateModalFavoriteButton(id);

      // Renderizar Checklist de Ingredientes
      const checkedList = state.checkedIngredients[id] || [];
      const ingContainer = document.getElementById('modal-ingredients');
      ingContainer.innerHTML = recipe.ingredients.map((item, idx) => {
        const isChecked = checkedList.includes(idx);
        return `
          <li class="flex items-start gap-2.5 cursor-pointer select-none group p-1.5 rounded-xl hover:bg-warmwhite/80 transition-colors" onclick="toggleIngredientCheck(${id}, ${idx})">
            <span class="mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${isChecked ? 'bg-sky border-sky text-warmwhite' : 'bg-warmwhite border-sky text-transparent group-hover:border-navy'}">
              ✓
            </span>
            <span class="${isChecked ? 'line-through text-navy/45' : 'text-navy'} transition-all leading-snug">
              ${item}
            </span>
          </li>
        `;
      }).join('');

      // Renderizar Modo de Preparo com Círculos Numerados em Azul Céu (#65B5E8)
      const stepsContainer = document.getElementById('modal-steps');
      stepsContainer.innerHTML = recipe.steps.map((step, idx) => `
        <li class="flex items-start gap-3.5">
          <span class="w-7 h-7 rounded-full bg-sky text-warmwhite font-extrabold text-sm flex items-center justify-center flex-shrink-0 mt-0.5 shadow-xs">
            ${idx + 1}
          </span>
          <p class="text-navy font-medium">${step}</p>
        </li>
      `).join('');

      // Dica Especial (se houver)
      const tipBox = document.getElementById('modal-tip-box');
      if (recipe.tip) {
        tipBox.classList.remove('hidden');
        document.getElementById('modal-tip-text').textContent = recipe.tip;
      } else {
        tipBox.classList.add('hidden');
      }

      const modal = document.getElementById('recipe-modal');
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
    }

    function closeRecipeModal() {
      document.getElementById('recipe-modal').classList.add('hidden');
      document.body.style.overflow = '';
      state.activeRecipeId = null;
    }

    function closeModalOnBackdrop(e) {
      if (e.target.id === 'recipe-modal') {
        closeRecipeModal();
      }
    }

    // Marcar/Desmarcar Ingrediente na Receita
    function toggleIngredientCheck(recipeId, idx) {
      if (!state.checkedIngredients[recipeId]) {
        state.checkedIngredients[recipeId] = [];
      }
      const pos = state.checkedIngredients[recipeId].indexOf(idx);
      if (pos === -1) {
        state.checkedIngredients[recipeId].push(idx);
      } else {
        state.checkedIngredients[recipeId].splice(pos, 1);
      }
      saveState();
      openRecipeModal(recipeId);
    }

    // Copiar Texto da Receita (compatível com iFrame via execCommand)
    function copyRecipeText() {
      const recipe = RECIPES.find(r => r.id === state.activeRecipeId);
      if (!recipe) return;

      const text = [
        `🎄 ${recipe.title.toUpperCase()} - Armazém Seu Natalino`,
        `"${recipe.tagline}"`,
        ``,
        `🥣 INGREDIENTES:`,
        ...recipe.ingredients.map(i => `• ${i}`),
        ``,
        `👩‍🍳 MODO DE PREPARO:`,
        ...recipe.steps.map((s, idx) => `${idx + 1}. ${s}`),
        recipe.tip ? `\n★ DICA ESPECIAL: ${recipe.tip}` : ''
      ].join('\n');

      copyToClipboardFallback(text, 'Receita copiada para a área de transferência!');
    }

    function copyToClipboardFallback(text, successMsg) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand('copy');
        showToast(successMsg);
      } catch (err) {
        showToast('Não foi possível copiar automaticamente.');
      }
      document.body.removeChild(textarea);
    }

    // LISTA DE COMPRAS INTERATIVA
    function toggleShoppingDrawer(open) {
      const drawer = document.getElementById('shopping-drawer');
      if (open) {
        renderShoppingList();
        drawer.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
      } else {
        drawer.classList.add('hidden');
        document.body.style.overflow = '';
      }
    }

    function closeDrawerOnBackdrop(e) {
      if (e.target.id === 'shopping-drawer') {
        toggleShoppingDrawer(false);
      }
    }

    function addAllIngredientsToShopping() {
      const recipe = RECIPES.find(r => r.id === state.activeRecipeId);
      if (!recipe) return;

      let addedCount = 0;
      recipe.ingredients.forEach(ing => {
        const exists = state.shoppingList.some(item => item.text.toLowerCase() === ing.toLowerCase());
        if (!exists) {
          state.shoppingList.push({
            id: Date.now() + Math.random(),
            text: ing,
            recipeName: recipe.title,
            done: false
          });
          addedCount++;
        }
      });

      saveState();
      if (addedCount > 0) {
        showToast(`${addedCount} ingredientes adicionados à Lista de Compras!`);
      } else {
        showToast('Todos os ingredientes desta receita já estão na sua lista!');
      }
    }

    function addManualShoppingItem(e) {
      e.preventDefault();
      const input = document.getElementById('manual-item-input');
      const val = input.value.trim();
      if (!val) return;

      state.shoppingList.unshift({
        id: Date.now(),
        text: val,
        recipeName: 'Item extra',
        done: false
      });
      input.value = '';
      saveState();
      renderShoppingList();
      showToast('Item adicionado à lista!');
    }

    function toggleShoppingItem(id) {
      const item = state.shoppingList.find(i => i.id === id);
      if (item) {
        item.done = !item.done;
        saveState();
        renderShoppingList();
      }
    }

    function removeShoppingItem(id) {
      state.shoppingList = state.shoppingList.filter(i => i.id !== id);
      saveState();
      renderShoppingList();
    }

    function clearCompletedShopping() {
      state.shoppingList = state.shoppingList.filter(i => !i.done);
      saveState();
      renderShoppingList();
      showToast('Itens concluídos removidos.');
    }

    function clearAllShopping() {
      state.shoppingList = [];
      saveState();
      renderShoppingList();
      showToast('Lista de compras esvaziada.');
    }

    function copyShoppingList() {
      if (state.shoppingList.length === 0) {
        showToast('Sua lista de compras está vazia.');
        return;
      }
      const text = [
        `🛒 LISTA DE COMPRAS DE NATAL - Armazém Seu Natalino`,
        ``,
        ...state.shoppingList.map(i => `${i.done ? '☑' : '☐'} ${i.text}`)
      ].join('\n');
      copyToClipboardFallback(text, 'Lista de compras copiada!');
    }

    function renderShoppingList() {
      const container = document.getElementById('shopping-list-container');
      if (state.shoppingList.length === 0) {
        container.innerHTML = `
          <div class="text-center py-12 px-4">
            <div class="w-14 h-14 bg-ice rounded-full flex items-center justify-center mx-auto mb-3 text-2xl">🛍️</div>
            <p class="font-script text-2xl text-navy mb-1">Sua lista está vazia</p>
            <p class="text-xs text-navy/70">Abra uma receita e clique em "Adicionar à Lista de Compras" ou digite um item acima.</p>
          </div>
        `;
        return;
      }

      container.innerHTML = state.shoppingList.map(item => `
        <div class="flex items-center justify-between gap-3 p-3 rounded-2xl border ${item.done ? 'bg-ice/30 border-pastel/50' : 'bg-warmwhite border-pastel shadow-2xs'} transition-all">
          <button onclick="toggleShoppingItem(${item.id})" class="flex items-start gap-3 text-left flex-grow">
            <span class="mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 ${item.done ? 'bg-sky border-sky text-warmwhite' : 'border-sky bg-warmwhite text-transparent'}">
              ✓
            </span>
            <div>
              <p class="text-sm font-bold ${item.done ? 'line-through text-navy/45' : 'text-navy'}">${item.text}</p>
              <span class="text-[11px] font-semibold text-sky">${item.recipeName}</span>
            </div>
          </button>
          <button onclick="removeShoppingItem(${item.id})" class="text-navy/40 hover:text-red-600 p-1 text-xs font-bold" title="Remover item">✕</button>
        </div>
      `).join('');
    }

    // Fechar modais com tecla ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeRecipeModal();
        toggleShoppingDrawer(false);
      }
    });

    // Gerenciamento Exclusivo da Imagem Oficial da Logo (image_1bfa67.png)
    const OFFICIAL_LOGO_FILE = 'image_1bfa67.png';

    function applyBrandLogo(src) {
      document.querySelectorAll('img[data-brand-logo="true"]').forEach(img => {
        img.src = src;
        img.classList.remove('hidden');
      });
    }

  

    function handleCustomLogoUpload(event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(e) {
        const dataUrl = e.target.result;
        try {
          localStorage.setItem('natalino_custom_logo', dataUrl);
        } catch (err) {
          // Ignora limite de armazenamento caso a imagem seja muito pesada
        }
        applyBrandLogo(dataUrl);
        showToast('Arquivo da logo carregado com sucesso!');
      };
      reader.readAsDataURL(file);
    }

    // Inicialização
    window.addEventListener('DOMContentLoaded', () => {
      const savedLogo = localStorage.getItem('natalino_custom_logo');
      applyBrandLogo(savedLogo || OFFICIAL_LOGO_FILE);
      updateCounters();
      renderRecipes();
    });
  