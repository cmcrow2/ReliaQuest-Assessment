import React from 'react';
import { tss } from '../tss';
import { useGetPokemons } from 'src/hooks/useGetPokemons';
import ReactFreezeframe from 'react-freezeframe';

export const PokemonListPage = () => {
  const { classes } = useStyles();
  const { data } = useGetPokemons();

  return (
    <div className={classes.root}>
      <ul className={classes.list}>
        {data?.map((d) => (
          <li key={d.id} className={classes.item}>
            <div className={classes.gifContainer}>
              <ReactFreezeframe
                src={(d.sprites as { animFront?: string })?.animFront}
                alt={d.name || ''}
              />
            </div>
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
  item: { display: 'flex', alignItems: 'center', gap: 10, marginTop: 10 },
  gifContainer: {
    width: 48,
    height: 'auto',
  },
}));
