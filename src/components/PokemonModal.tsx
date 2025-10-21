import React from 'react';
import { Modal } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { useGetPokemons } from 'src/hooks/useGetPokemons';
import { CloseOutlined } from '@ant-design/icons';

export function PokemonModal() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  // The easiest way to pull data for the modal with a new link
  const { data } = useGetPokemons();

  const p = (data ?? []).find((x) => String(x.id) === String(id));

  // Go back to list page whenever user closes modal
  const close = () => {
    navigate('/list');
  };

  return (
    <Modal
      open
      onCancel={close}
      footer={null}
      title={p?.name ?? `Pokemon Index: ${id}`}
      closable
      closeIcon={
        <button
          aria-label="Close modal"
          onClick={close}
          style={{ border: 'none', background: 'transparent' }}
        >
          <CloseOutlined />
        </button>
      }
    >
      {/* ───── Pokemon Information ───── */}
      {p ? (
        <>
          <p>{p.id}</p>
          <p>{p.name}</p>
          <p>{(p.types ?? []).join(', ')}</p>
        </>
      ) : (
        <p>Loading…</p>
      )}
    </Modal>
  );
}
