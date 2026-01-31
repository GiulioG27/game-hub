import { HStack, Switch } from "@chakra-ui/react";
import React from "react";
import { useColorMode } from "./ui/color-mode";

function ColorModeSwitch() {
  const { toggleColorMode, colorMode } = useColorMode();
  return (
    <HStack>
      <Switch.Root checked={colorMode === "dark"} colorPalette={"green"}>
        <Switch.Control onClick={toggleColorMode} />
        <Switch.Label whiteSpace={"nowrap"}>Dark Mode</Switch.Label>
      </Switch.Root>
    </HStack>
  );
}

export default ColorModeSwitch;
