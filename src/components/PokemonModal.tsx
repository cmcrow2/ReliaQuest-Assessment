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
          <img src={data?.sprites?.staticFront || undefined} alt={data.name} />
          <p>{data.id}</p>
          <p>{data.name}</p>
          {data.types?.map((t) => (
            <span key={t} className={classes.typeBadge} data-type={t.toLowerCase()}>
              {t}
            </span>
          ))}
          <p>{data.captureRate}</p>
          <p>{data.height}</p>
          <p>{data.weight}</p>
          <p>{data?.stats?.hp || ''}</p>
          <p>{data?.stats?.attack || ''}</p>
          <p>{data?.stats?.defense || ''}</p>
          <p>{data?.stats?.['special-attack'] || ''}</p>
          <p>{data?.stats?.['special-defense'] || ''}</p>
          <p>{data?.stats?.speed || ''}</p>
        </>
      ) : (
        <p>Loading…</p>
      )}
    </Modal>
  );
};

const useStyles = tss.create(() => ({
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

export default PokemonModal;
