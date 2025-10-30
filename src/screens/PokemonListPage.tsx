import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { tss } from '../tss';
import { useGetPokemons } from 'src/hooks/useGetPokemons';
import PokemonInfo from 'src/components/PokemonInfo';
import ReactFreezeframe from 'react-freezeframe';
import { Pagination } from 'antd';

export const PokemonListPage: React.FC = () => {
  const { classes, cx } = useStyles();
  const [query, setQuery] = useState('');
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  // Debounce
  const [debounced, setDebounced] = useState(query);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(query), 500);
    return () => clearTimeout(id);
  }, [query]);

  // Reset to first page whenever search changes
  useEffect(() => {
    setPage(1);
  }, [debounced]);

  const limit = 20;
  const offset = (page - 1) * 20;
  const { data, loading } = useGetPokemons(limit, offset, debounced);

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
          {data.length}/{data?.length ?? 0}
        </span>
      </div>

      {/* ───── Pagination ───── */}
      <Pagination
        className={classes.pager}
        simple
        current={page}
        total={151} // ✅ total ITEMS, not data.length
        pageSize={20}
        showSizeChanger={false}
        onChange={(p) => setPage(p)}
      />

      {/* ───── Pokemon List ───── */}
      {loading && !data.length ? (
        <div>Loading Information...</div>
      ) : (
        <ul className={classes.list}>
          {data.map((d) => {
            const { id } = d;
            const hovering = hoverId === id;
            const anim = (d.sprites as { animFront?: string | null })?.animFront || '';
            return (
              <li
                key={id}
                className={classes.item}
                onMouseEnter={() => setHoverId(id)}
                onMouseLeave={() => setHoverId(null)}
              >
                <span className={classes.pokemonNumber}>[{d.id}]</span>
                <div className={classes.gifContainer}>
                  <div className={cx(hovering && classes.hidden)}>
                    <ReactFreezeframe
                      src={anim}
                      options={{ trigger: false, responsive: true, overlay: false }}
                    />
                  </div>
                  <img
                    src={anim}
                    alt={d.name || ''}
                    className={cx(classes.fillImg, !hovering && classes.hidden)}
                  />
                </div>
                <PokemonInfo id={d.id} name={d.name} types={d.types || []} />
              </li>
            );
          })}
        </ul>
      )}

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

  pager: {
    paddingTop: 10,
    paddingBottom: 10,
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

  gifContainer: {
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
    position: 'absolute',
    inset: 0,
    objectFit: 'contain',
    display: 'block',
  },

  hidden: { opacity: 0, visibility: 'hidden' },
}));
