import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import "./components/GameCard/GameCard";
import GameCard from "./components/GameCard/GameCard";
import {
  Button,
  ChakraProvider,
  defaultSystem,
  Grid,
  GridItem,
  Show,
  Theme,
} from "@chakra-ui/react";
import Navbar from "./components/Navbar";
import { ColorModeProvider, useColorMode } from "./components/ui/color-mode";

function App() {
  const { colorMode } = useColorMode();
  return (
    <Grid
      templateAreas={{
        base: `"nav" "main"`,
        lg: `"nav nav" "aside main"`,
      }}
    >
      <GridItem area="nav" bg="bg.panel">
        <Navbar />
      </GridItem>
      <GridItem area="aside" bg="gold" hideBelow="lg">
        Aside
      </GridItem>
      <GridItem area="main" bg="dodgerblue">
        Main
      </GridItem>
    </Grid>
  );
}

export default App;
