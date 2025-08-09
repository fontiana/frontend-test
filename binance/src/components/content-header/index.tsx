import CreateList from "../create-list";
import { ListSelector } from "../list-selector";
import { HeaderContent } from "./styles";

const ContentHeader = () => {
  return (
    <HeaderContent>
      <ListSelector />
      <CreateList />
    </HeaderContent>
  );
};

export default ContentHeader;
