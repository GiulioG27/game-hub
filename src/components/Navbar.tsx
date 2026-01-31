import { HStack, Image, Text } from "@chakra-ui/react";

import logo from "../assets/logo.webp";
import { ColorModeProvider } from "./ui/color-mode";
import ColorModeSwitch from "./ColorModeSwitch";
import SearchInput from "./SearchInput";

interface Props {
  onSearch: (searchText: string) => void;
}

function Navbar({ onSearch }: Props) {
  return (
    <div>
      <HStack padding={"5px"}>
        <Image src={logo} boxSize="60px" />
        <SearchInput onSearch={onSearch} />
        <ColorModeSwitch></ColorModeSwitch>
      </HStack>
    </div>
  );
}

export default Navbar;
