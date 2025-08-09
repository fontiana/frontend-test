import { type PropsWithChildren } from "react";
import { BoxContainer } from "./styles";

const Box = ({ children }: PropsWithChildren) => {
  return <BoxContainer>{children}</BoxContainer>;
};

export default Box;
