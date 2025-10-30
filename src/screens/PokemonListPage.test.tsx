import React from 'react';
import { act, render, waitFor } from 'src/test-utils';
import { PokemonListPage } from './PokemonListPage';
import { MemoryRouter, useNavigate } from 'react-router-dom';
import { useGetPokemons } from '../hooks/useGetPokemons';

jest.mock('src/hooks/useGetPokemons', () => ({
  useGetPokemons: jest.fn().mockReturnValue({ data: [{ id: '1', name: 'Bulbasaur' }] }),
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(),
}));

jest.mock('react-freezeframe', () => ({
  __esModule: true,
  default: () => null,
}));

jest.mock('antd', () => ({
  ...jest.requireActual('antd'),
  Pagination: ({ total, current, onChange }: any) => (
    <div data-testid="mock-pagination">
      <button onClick={() => onChange(current - 1)}>Prev</button>
      <span>
        Page {current} of {Math.ceil(total / 20)}
      </span>
      <button onClick={() => onChange(current + 1)}>Next</button>
    </div>
  ),
}));

describe('PokemonListPage', () => {
  const mockUseGetPokemons = useGetPokemons as jest.Mock;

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

  test('typing in the search bar filters the results', async () => {
    mockUseGetPokemons
      .mockReturnValueOnce({
        data: [
          { id: '1', name: 'Bulbasaur', types: [] },
          { id: '4', name: 'Charmander', types: [] },
          { id: '7', name: 'Squirtle', types: [] },
        ],
        loading: false,
        error: undefined,
        total: 3,
      })
      .mockReturnValue({
        data: [{ id: '4', name: 'Charmander', types: [] }],
        loading: false,
        error: undefined,
        total: 1,
      });

    const { getByRole, queryByText, user } = render(
      <MemoryRouter>
        <PokemonListPage />
      </MemoryRouter>,
    );

    const input = getByRole('textbox');

    // Initially all should be visible
    expect(queryByText(/Bulbasaur/i)).toBeInTheDocument();
    expect(queryByText(/Charmander/i)).toBeInTheDocument();
    expect(queryByText(/Squirtle/i)).toBeInTheDocument();

    // Type "char"
    await user.type(input, 'char');

    // Now only Charmander should remain, using waitFor because of debounce
    await waitFor(() => {
      expect(queryByText(/Charmander/i)).toBeInTheDocument();
      expect(queryByText(/Bulbasaur/i)).not.toBeInTheDocument();
      expect(queryByText(/Squirtle/i)).not.toBeInTheDocument();
    });
  });
});
