export async function fetchPokemons(limit: number = 50) {
  try {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon?limit=${limit}`);
    const data = await res.json();

    const detailed = await Promise.all(
      data.results.map(async (p: any) => {
        const detail = await fetch(p.url).then((r) => r.json());
        const species = await fetch(detail.species.url).then((r) => r.json());

        // ambil rantai evolusi
        const evoChain = await fetch(species.evolution_chain.url).then((r) =>
          r.json()
        );

        // ambil base form & next evolution
        const baseName = evoChain.chain.species.name;
        const nextEvo = evoChain.chain.evolves_to[0]?.species.name || null;

        // ambil gambar untuk base dan evolusi (kalau ada)
        const baseDetail = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${baseName}`
        ).then((r) => r.json());

        const nextDetail = nextEvo
          ? await fetch(`https://pokeapi.co/api/v2/pokemon/${nextEvo}`).then(
              (r) => r.json()
            )
          : null;

        return {
          name: baseName,
          baseImg: baseDetail.sprites.front_default,
          baseTypes: baseDetail.types.map((t: any) => t.type.name),
          nextEvolution: nextEvo
            ? {
                name: nextEvo,
                image: nextDetail?.sprites.front_default,
                types: nextDetail?.types.map((t: any) => t.type.name),
              }
            : null,
        };
      })
    );

    // Hapus duplikat base Pokémon (karena API kadang dobel)
    const unique = detailed.filter(
      (v, i, a) => a.findIndex((t) => t.name === v.name) === i
    );

    return unique;
  } catch (error) {
    console.error("Error fetching Pokemons:", error);
    return [];
  }
}

export async function fetchPokemonss(limit = 30) {
  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?limit=${limit}`
    );
    const data = await response.json();

    const detailed = await Promise.all(
      data.results.map(async (item: any) => {
        const res = await fetch(item.url);
        const detail = await res.json();

        return {
          name: detail.name,
          image: detail.sprites.front_default,
          types: detail.types.map((t: any) => t.type.name),
        };
      })
    );

    return detailed;
  } catch (error) {
    console.error("Error fetching Pokémon list:", error);
    return [];
  }
}
