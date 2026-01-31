import { Input, InputGroup } from "@chakra-ui/react";
import React from "react";
import { LuSearch } from "react-icons/lu";

function SearchInput() {
  return (
    <InputGroup startElement={<LuSearch />}>
      <Input borderRadius={20} placeholder="Search games..." />
    </InputGroup>
  );
}

export default SearchInput;
