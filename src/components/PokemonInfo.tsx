import React, { useState } from 'react';
import { Button, Modal } from 'antd';
import { CloseOutlined } from '@ant-design/icons';
import { tss } from '../tss';

interface PokemonInfoProps {
  id: string;
  name: string;
  types: string[];
}

const PokemonInfo: React.FC<PokemonInfoProps> = ({ id, name, types }) => {
  const { classes } = useStyles();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      {/* ───── Open Modal ───── */}
      <Button type="primary" onClick={showModal} className={classes.modalButton}>
        {/* Pokemon Name */}
        <span>{name}</span>
      </Button>
      {/* Type Badges */}
      {types?.map((t) => (
        <span key={t} className={classes.typeBadge} data-type={t.toLowerCase()}>
          {t}
        </span>
      ))}
      {/* ───── Modal Window ───── */}
      <Modal
        title={name}
        open={isModalOpen}
        onCancel={closeModal}
        footer={null}
        closable
        closeIcon={
          <button aria-label="Close modal" className={classes.closeModal} onClick={closeModal}>
            <CloseOutlined />
          </button>
        }
      >
        {/* Pokemon Information */}
        <p>{id}</p>
        <p>{name}</p>
        <p>{types.join(', ')}</p>
      </Modal>
    </>
  );
};

const useStyles = tss.create(() => ({
  modalButton: {
    background: 'transparent',
    border: 'transparent solid 1px',
    boxShadow: 'none',

    '&&&:hover': {
      backgroundColor: 'transparent !important',
      boxShadow: 'none !important',
      color: 'inherit',
      border: 'white solid 1px !important',
    },
  },

  closeModal: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: 'none',
    background: 'transparent',
    cursor: 'pointer',
  },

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

export default PokemonInfo;
