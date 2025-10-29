// PokemonListPage.test.tsx
import React from 'react';
import { act, render } from 'src/test-utils';
import { PokemonListPage } from './PokemonListPage';
import { MemoryRouter, useNavigate } from 'react-router-dom';

jest.mock('src/hooks/useGetPokemons', () => ({
  useGetPokemons: jest.fn().mockReturnValue({ data: [{ id: '1', name: 'Bulbasaur' }] }),
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(),
}));

describe('PokemonListPage', () => {
  test('it renders', () => {
    const { getByText } = render(
      <MemoryRouter>
        <PokemonListPage />
      </MemoryRouter>,
    );
    getByText('Bulbasaur');
  });

  test('clicking on a pokemon calls navigate', async () => {
    const mockNavigate = jest.fn();
    (useNavigate as jest.Mock).mockReturnValue(mockNavigate);

    const { getByText, user } = render(
      <MemoryRouter initialEntries={['/']}>
        <PokemonListPage />
      </MemoryRouter>,
    );

    await act(async () => {
      await user.click(getByText('Bulbasaur'));
    });

    expect(mockNavigate).toHaveBeenCalledWith('/list/pokemon/1', expect.anything());
  });

  test.todo('typing in the search bar filters the results');
});
