import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ApolloProvider } from '@apollo/client/react';
import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client';

import { LayoutWrapper } from './LayoutWrapper';
import { HomePage } from './screens/HomePage';
import { PokemonListPage } from './screens/PokemonListPage';
import { PokemonModal } from './components/PokemonModal';

const client = new ApolloClient({
  link: new HttpLink({ uri: 'https://graphql.pokeapi.co/v1beta2' }),
  cache: new InMemoryCache(),
});

const App = () => (
  <ApolloProvider client={client}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LayoutWrapper />}>
          <Route index element={<HomePage />} />
          <Route path="list" element={<PokemonListPage />}>
            {/* Child path for modal */}
            <Route path="pokemon/:id" element={<PokemonModal />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </ApolloProvider>
);

export default App;
