import { Select } from "antd";
import React, { useEffect } from "react";
import { useList, type ListItem } from "../../context/list-context";

const { Option } = Select;

export const ListSelector: React.FC = () => {
  const { lists, selectedListName, selectList } = useList();

  useEffect(() => {
    if (!selectedListName && lists.length > 0) {
      selectList(lists[lists.length - 1].name);
    }
  }, [lists, selectedListName, selectList]);

  return (
    <Select<string>
      style={{ width: " 100%" }}
      placeholder="Selecione uma lista"
      onChange={selectList}
      value={selectedListName}
    >
      {lists.map((list: ListItem) => (
        <Option key={list.name} value={list.name}>
          {list.name}
        </Option>
      ))}
    </Select>
  );
};
