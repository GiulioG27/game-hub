import "./App.css";

import "./components/GameCard";
import { Grid, GridItem } from "@chakra-ui/react";
import Navbar from "./components/Navbar";
import GameGrid from "./components/GameGrid";
import GenreList from "./components/GenreList";

function App() {
  return (
    <Grid
      templateAreas={{
        base: `"nav" "main"`,
        lg: `"nav nav" "aside main"`,
      }}
      templateColumns={{
        base: "1fr", //takes up all available space
        lg: "200px 1fr",
      }}
    >
      <GridItem area="nav" bg="bg.panel">
        <Navbar />
      </GridItem>
      <GridItem area="aside" paddingX={5} hideBelow="lg">
        <GenreList />
      </GridItem>
      <GridItem area="main">
        <GameGrid></GameGrid>
      </GridItem>
    </Grid>
  );
}

export default App;
