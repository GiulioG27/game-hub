import { HStack, Image, Text } from "@chakra-ui/react";

import logo from "../assets/logo.webp";
import { ColorModeProvider } from "./ui/color-mode";
import ColorModeSwitch from "./ColorModeSwitch";
import SearchInput from "./SearchInput";

function Navbar() {
  return (
    <div>
      <HStack padding={"5px"}>
        <Image src={logo} boxSize="60px" />
        <SearchInput />
        <ColorModeSwitch></ColorModeSwitch>
      </HStack>
    </div>
  );
}

export default Navbar;
