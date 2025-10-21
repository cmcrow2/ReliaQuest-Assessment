import React from 'react';
import { Modal } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { useGetPokemonDetails } from 'src/hooks/useGetPokemons';
import { CloseOutlined } from '@ant-design/icons';
import { tss } from '../tss';

const PokemonModal = () => {
  const { classes } = useStyles();
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // The easiest way to pull data for the modal with a new link
  const { data } = useGetPokemonDetails(id || 0);

  // Go back to list page whenever user closes modal
  const close = () => {
    navigate('/list');
  };

  const adjustedId = data?.id.padStart(4, '0') || '0000';

  return (
    <Modal
      open
      onCancel={close}
      footer={null}
      title={null}
      closable
      closeIcon={<CloseOutlined aria-label="Close modal" onClick={close} />}
    >
      {/* ───── Pokemon Information ───── */}
      {data ? (
        <>
          <div className={classes.headline}>
            <img
              src={data?.sprites?.staticFront || undefined}
              alt={data.name}
              className={classes.headlineImage}
            />
            <div className={classes.headlineInformation}>
              <p className={classes.name}>{`${data.name} #${adjustedId}`}</p>
              {data.types?.map((t) => (
                <span key={t} className={classes.typeBadge} data-type={t.toLowerCase()}>
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className={classes.stats}>
              <span className={classes.category}>Capture Rate: </span>
              {data.captureRate}
            </p>
            <p className={classes.stats}>
              <span className={classes.category}>Height: </span>
              {data.height}
            </p>
            <p className={classes.stats}>
              <span className={classes.category}>Weight: </span>
              {data.weight}
            </p>
            <p className={classes.stats}>
              <span className={classes.category}>Stats: </span>
              {data?.stats?.hp || ''}
            </p>
            <p className={classes.stats}>
              <span className={classes.category}>Attack: </span>
              {data?.stats?.attack || ''}
            </p>
            <p className={classes.stats}>
              <span className={classes.category}>Defense: </span>
              {data?.stats?.defense || ''}
            </p>
            <p className={classes.stats}>
              <span className={classes.category}>Special Attack: </span>
              {data?.stats?.['special-attack'] || ''}
            </p>
            <p className={classes.stats}>
              <span className={classes.category}>Special Defense: </span>
              {data?.stats?.['special-defense'] || ''}
            </p>
            <p className={classes.stats}>
              <span className={classes.category}>Speed: </span>
              {data?.stats?.speed || ''}
            </p>
          </div>
        </>
      ) : (
        <p>Loading…</p>
      )}
    </Modal>
  );
};

const useStyles = tss.create(() => ({
  headline: {
    display: 'grid',
    gridTemplateColumns: '88px 1fr',
    columnGap: 12,
    fontSize: 16,
    alignItems: 'start',
    '& > :first-child': {
      gridColumn: '1',
      gridRow: '1 / -1',
      justifySelf: 'start',
    },
    '& > :not(:first-child)': {
      gridColumn: '2',
    },
  },

  headlineImage: {
    width: 88,
    height: 88,
    padding: 8,
    objectFit: 'contain',
    background: 'rgba(255,255,255,0.06)',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: 12,
    boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.25)',
  },

  headlineInformation: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: 4,
    lineHeight: 1.1,
    marginLeft: 20,
    marginTop: 10,
    '& > p': { margin: 0 },
    '& > span': { marginTop: 4 },
  },

  name: {
    fontWeight: 'bold',
  },

  typeBadge: {
    display: 'inline-block',
    padding: '2px 8px',
    borderRadius: 999,
    fontSize: 14,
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

  stats: {
    fontSize: 16,
  },

  category: {
    fontWeight: 'bold',
    fontSize: 16,
  },
}));

export default PokemonModal;
