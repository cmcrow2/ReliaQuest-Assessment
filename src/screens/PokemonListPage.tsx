import React from 'react';
import { Outlet } from 'react-router-dom';
import { tss } from '../tss';
import { useGetPokemons } from 'src/hooks/useGetPokemons';
import PokemonInfo from 'src/components/PokemonInfo';

export const PokemonListPage: React.FC = () => {
  const { classes } = useStyles();
  const { data } = useGetPokemons();
  const [query, setQuery] = React.useState('');

  // Debounce
  const [debounced, setDebounced] = React.useState(query);
  React.useEffect(() => {
    const id: ReturnType<typeof setTimeout> = setTimeout(() => setDebounced(query), 250);
    return () => clearTimeout(id);
  }, [query]);

  // Filter list
  const filtered = React.useMemo(() => {
    const q = debounced.trim().toLowerCase();
    if (!q) return data ?? [];
    return (data ?? []).filter((p) => {
      const name = (p.name ?? '').toLowerCase();
      const types = (p.types ?? []).join(' ').toLowerCase();
      return name.includes(q) || types.includes(q);
    });
  }, [data, debounced]);

  return (
    <div className={classes.root}>
      {/* ───── Search Bar ───── */}
      <div className={classes.controls}>
        <input
          className={classes.input}
          placeholder="Search by name or type…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span>
          {filtered.length}/{data?.length ?? 0}
        </span>
      </div>

      {/* ───── Pokemon List ───── */}
      <ul className={classes.list}>
        {filtered?.map((d) => {
          const { id } = d;
          const staticImage = (d.sprites as { staticFront?: string | null })?.staticFront || '';
          return (
            <li key={id} className={classes.item}>
              <span className={classes.pokemonNumber}>[{d.id}]</span>
              <div className={classes.imageContainer}>
                {/* Static Image, changed because Jest hates react-freezeframe */}
                <img src={staticImage} alt={d.name || ''} className={classes.fillImg} />
              </div>
              <PokemonInfo id={d.id} name={d.name} types={d.types || []} />
            </li>
          );
        })}
      </ul>

      {/* Modal */}
      <Outlet />
    </div>
  );
};

const useStyles = tss.create(({ theme }) => ({
  root: { color: theme.color.text.primary, fontSize: 15 },

  controls: {
    marginBottom: 10,
    marginTop: 10,
    display: 'flex',
    gap: 10,
    alignItems: 'center',
  },

  input: {
    width: 250,
    height: 20,
    padding: '20px 10px 20px 10px',
    background: 'transparent',
    border: 'solid',
    borderWidth: '1px',
    color: 'white',
    fontSize: 15,
  },

  list: { listStyle: 'none', margin: 0, padding: 0, width: 'fit-content' },

  item: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    marginBottom: 10,
    outline: 'none',
  },

  pokemonNumber: {
    fontSize: 20,
    width: 50,
    textAlign: 'center',
  },

  imageContainer: {
    width: 64,
    height: 'auto',
    position: 'relative',
    overflow: 'hidden',
    lineHeight: 0,
    flex: '0 0 auto',
  },

  fillImg: {
    height: '100%',
    width: '100%',
  },
}));
