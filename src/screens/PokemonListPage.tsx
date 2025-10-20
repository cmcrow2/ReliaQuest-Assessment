import React from 'react';
import { tss } from '../tss';
import { useGetPokemons } from 'src/hooks/useGetPokemons';

export const PokemonListPage = () => {
  const { classes } = useStyles();
  const { data } = useGetPokemons();

  return (
    <div className={classes.root}>
      <ul className={classes.list}>
        {data?.map((d) => (
          <li key={d.id} className={classes.item}>
            <img
              className={classes.sprite}
              src={(d.sprites as { staticFront?: string })?.staticFront}
              alt={d.name || ''}
            />
            {d.name}
          </li>
        ))}
      </ul>
    </div>
  );
};

const useStyles = tss.create(({ theme }) => ({
  root: {
    color: theme.color.text.primary,
  },
  list: { listStyle: 'none', margin: 0, padding: 0 },
  item: { display: 'flex', alignItems: 'center', gap: 8 },
  sprite: {
    width: 48,
    height: 48,
    objectFit: 'contain',
  },
}));
