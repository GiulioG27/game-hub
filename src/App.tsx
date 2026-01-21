import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

import "./components/GameCard/GameCard";
import GameCard from "./components/GameCard/GameCard";
import { Button } from "@chakra-ui/react";

function App() {
  return (
    <>
      <Button colorPalette={"blue"}>CLick me</Button>
    </>
  );
}

export default App;
