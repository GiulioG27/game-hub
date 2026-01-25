import { HStack, Image, Text } from "@chakra-ui/react";

import logo from "../assets/logo.webp";
import { ColorModeProvider } from "./ui/color-mode";
import ColorModeSwitch from "./ColorModeSwitch";

function Navbar() {
  return (
    <div>
      <HStack justifyContent={"space-between"} padding={"5px"}>
        <Image src={logo} boxSize="60px" />
        <Text>NavBar</Text>
        <ColorModeSwitch></ColorModeSwitch>
      </HStack>
    </div>
  );
}

export default Navbar;
