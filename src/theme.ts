import { createSystem, defaultConfig } from "@chakra-ui/react";
import { DarkMode } from "./components/ui/color-mode";

const system = createSystem(defaultConfig, {
  theme: {
    tokens: {
      colors: "darkand ",
    },
  },
});

export default system;
