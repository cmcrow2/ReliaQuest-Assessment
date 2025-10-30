import { gql } from '@apollo/client';
import { useQuery } from '@apollo/client/react';

export interface Pokemon {
  id: string;
  name: string;
  types?: string[];
  sprites?: object;
}

export interface PokemonAggregate {
  pokemon_aggregate: {
    aggregate: {
      count: number;
    };
  };
}

export interface PokemonDetail extends Pokemon {
  sprites?: {
    staticFront?: string | null;
    animFront?: string | null;
  };
  types?: string[];
  name: string;

  height?: number;
  weight?: number;
  captureRate?: number;
  stats?: Record<string, number>;
}

export const GET_POKEMONS = gql`
  query GetPokemons($search: String, $limit: Int = 20, $offset: Int = 0) {
    pokemon(
      limit: $limit
      offset: $offset
      order_by: { id: asc }
      where: {
        id: { _lt: 152 }
        _or: [
          {
            pokemonspecy: {
              pokemonspeciesnames: { language: { name: { _eq: "en" } }, name: { _ilike: $search } }
            }
          }
          {
            pokemontypes: {
              type: { typenames: { language: { name: { _eq: "en" } }, name: { _ilike: $search } } }
            }
          }
        ]
      }
    ) {
      id
      pokemonspecy {
        pokemonspeciesnames(where: { language: { name: { _eq: "en" } } }) {
          name
        }
      }
      pokemonsprites {
        sprites(path: "versions.generation-v.black-white.front_default")
        animFront: sprites(path: "versions.generation-v.black-white.animated.front_default")
      }
      pokemontypes {
        type {
          typenames(where: { language: { name: { _eq: "en" } } }) {
            name
          }
        }
      }
    }

    pokemon_aggregate(
      where: {
        id: { _lt: 152 }
        _or: [
          {
            pokemonspecy: {
              pokemonspeciesnames: { language: { name: { _eq: "en" } }, name: { _ilike: $search } }
            }
          }
          {
            pokemontypes: {
              type: { typenames: { language: { name: { _eq: "en" } }, name: { _ilike: $search } } }
            }
          }
        ]
      }
    ) {
      aggregate {
        count
      }
    }
  }
`;

export const GET_POKEMON_DETAILS = gql`
  query GetPokemonDetails($id: Int!) {
    pokemon(where: { id: { _eq: $id } }) {
      id
      pokemonspecy {
        id
        pokemonspeciesnames(where: { language: { name: { _eq: "en" } } }) {
          name
        }
        capture_rate
      }
      pokemonsprites {
        sprites(path: "other.official-artwork.front_default")
      }
      pokemontypes {
        type {
          typenames(where: { language: { name: { _eq: "en" } } }) {
            name
          }
        }
      }
      weight
      height
      pokemonstats {
        base_stat
        stat {
          name
        }
      }
    }
  }
`;

// Search should be done client-side for the mid-level assessment. Uncomment for the senior assessment.
export const useGetPokemons = (
  limit: number,
  offset: number,
  search: string = '',
): {
  data: Pokemon[];
  loading: boolean;
  error: useQuery.Result['error'];
  total: number;
} => {
  const { data, loading, error } = useQuery<{
    pokemon: any[];
    pokemon_aggregate: { aggregate: { count: number } };
  }>(GET_POKEMONS, {
    variables: {
      search: `%${search}%`,
      limit,
      offset,
    },
  });

  return {
    data:
      data?.pokemon?.map(
        (p): Pokemon => ({
          id: p.id,
          name: p.pokemonspecy.pokemonspeciesnames?.[0]?.name,
          types: (p.pokemontypes ?? []).map(
            (pt: { type?: { typenames?: Array<{ name?: string | null }> } }) =>
              pt?.type?.typenames?.[0]?.name,
          ),
          sprites: {
            animFront: p.pokemonsprites?.[0]?.animFront,
            staticFront: p.pokemonsprites?.[0]?.sprites,
          },
        }),
      ) ?? [],
    loading,
    error,
    total: data?.pokemon_aggregate?.aggregate?.count ?? 0,
  };
};

export const useGetPokemonDetails = (
  id: string | number,
): {
  data: PokemonDetail | undefined;
  loading: boolean;
  error: useQuery.Result['error'];
} => {
  const intId = Number(id);
  const skip = !Number.isFinite(intId);

  const { data, loading, error } = useQuery<{ pokemon: any[] }>(GET_POKEMON_DETAILS, {
    variables: { id: intId },
    skip,
  });

  const p = data?.pokemon?.[0];

  return {
    data: p
      ? ({
          // ───── ID, Name, Types, Sprite ─────
          id: String(p.id),
          name: p.pokemonspecy?.pokemonspeciesnames?.[0]?.name,
          types: (p.pokemontypes ?? []).map(
            (pt: { type?: { typenames?: Array<{ name?: string | null }> } }) =>
              pt?.type?.typenames?.[0]?.name,
          ),
          sprites: {
            staticFront: p.pokemonsprites?.[0]?.sprites ?? undefined,
          },
          // ───── Height and Weight ─────
          height: typeof p.height === 'number' ? p.height : undefined,
          weight: typeof p.weight === 'number' ? p.weight : undefined,
          // ───── Cature Rate ─────
          captureRate:
            typeof p.pokemonspecy?.capture_rate === 'number'
              ? p.pokemonspecy.capture_rate
              : undefined,
          // ───── Stats ─────
          stats:
            p.pokemonstats?.reduce(
              (acc: { [x: string]: number }, s: { stat: { name: string }; base_stat: number }) => {
                if (s.stat?.name && typeof s.base_stat === 'number') {
                  acc[s.stat.name] = s.base_stat;
                }
                return acc;
              },
              {},
            ) || undefined,
        } as PokemonDetail)
      : undefined,
    loading,
    error,
  };
};
