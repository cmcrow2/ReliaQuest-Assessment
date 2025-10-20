import React, { useState } from 'react';
import { tss } from '../tss';
import { useGetPokemons } from 'src/hooks/useGetPokemons';
import ReactFreezeframe from 'react-freezeframe';

export const PokemonListPage = () => {
  const { classes, cx } = useStyles();
  const { data } = useGetPokemons();
  const [hoverId, setHoverId] = useState<string | null>(null);

  return (
    <div className={classes.root}>
      <ul className={classes.list}>
        {data?.map((d) => {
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
              <div className={classes.gifContainer}>
                {/* Frozen image (Freezeframe) — visible by default */}
                <div className={cx(hovering && classes.hidden)}>
                  <ReactFreezeframe
                    src={anim}
                    options={{ trigger: false, responsive: true, overlay: false }}
                  />
                </div>
                {/* Animated GIF — shown on hover/focus */}
                <img
                  src={anim}
                  alt={d.name || ''}
                  className={cx(classes.fillImg, !hovering && classes.hidden)}
                />
              </div>
              {/* Pokemon Name */}
              <span>{d.name}</span>

              {/* Type Badges */}
              {d.types?.map((t) => (
                <span key={t} className={classes.typeBadge} data-type={t.toLowerCase()}>
                  {t}
                </span>
              ))}
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const useStyles = tss.create(({ theme }) => ({
  root: { color: theme.color.text.primary },
  list: { listStyle: 'none', margin: 0, padding: 0 },
  item: { display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, outline: 'none' },

  gifContainer: {
    width: 48,
    height: 'auto',
    position: 'relative',
    overflow: 'hidden',
    lineHeight: 0,
    flex: '0 0 auto',
  },

  fillImg: {
    position: 'absolute',
    inset: 0,
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    display: 'block',
  },

  // Toggle visibility without layout shifts
  hidden: { opacity: 0, visibility: 'hidden' },

  typeBadge: {
    display: 'inline-block',
    padding: '2px 8px',
    borderRadius: 999,
    fontSize: 12,
    lineHeight: 1,
    border: '1px solid transparent',
    '&[data-type="grass"]': { background: '#74CB48', color: '#000', borderColor: '#5ea23a' },
    '&[data-type="fire"]': { background: '#F57D31', color: '#000', borderColor: '#cc6628' },
    '&[data-type="water"]': { background: '#6493EB', color: '#fff', borderColor: '#5076bc' },
    '&[data-type="electric"]': { background: '#F9CF30', color: '#000', borderColor: '#d1ae28' },
    '&[data-type="dragon"]': { background: '#7037FF', color: '#fff', border: '1px solid #582ecc' },
    '&[data-type="bug"]': { background: '#A7B723', color: '#000', border: '1px solid #7f8f19' },
    '&[data-type="dark"]': { background: '#75574C', color: '#fff', border: '1px solid #5b463e' },
    '&[data-type="fairy"]': { background: '#E69EAC', color: '#000', border: '1px solid #c07f8b' },
    '&[data-type="fighting"]': {
      background: '#C12239',
      color: '#fff',
      border: '1px solid #9b1b2e',
    },
    '&[data-type="flying"]': { background: '#A891EC', color: '#000', border: '1px solid #8574c2' },
    '&[data-type="ghost"]': { background: '#70559B', color: '#fff', border: '1px solid #5a457d' },
    '&[data-type="ground"]': { background: '#DEC16B', color: '#000', border: '1px solid #b79f58' },
    '&[data-type="ice"]': { background: '#9AD6DF', color: '#000', border: '1px solid #7bb0b8' },
    '&[data-type="normal"]': { background: '#AAA67F', color: '#000', border: '1px solid #888465' },
    '&[data-type="poison"]': { background: '#A43E9E', color: '#fff', border: '1px solid #82327e' },
    '&[data-type="psychic"]': { background: '#FB5584', color: '#000', border: '1px solid #cf466b' },
    '&[data-type="rock"]': { background: '#B69E31', color: '#000', border: '1px solid #927e27' },
    '&[data-type="steel"]': { background: '#B7B9D0', color: '#000', border: '1px solid #9294a7' },
  },
}));
