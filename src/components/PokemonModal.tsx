import React from 'react';
import { Modal } from 'antd';
import { useNavigate, useParams } from 'react-router-dom';
import { useGetPokemonDetails } from 'src/hooks/useGetPokemons';
import { CloseOutlined } from '@ant-design/icons';

export function PokemonModal() {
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
          <p>{(data.types ?? []).join(', ')}</p>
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
}
