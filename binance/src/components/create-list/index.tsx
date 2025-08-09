import { PlusOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal } from "antd";
import { useState } from "react";
import { useList } from "../../context/list-context";

const { useForm } = Form;

type ListType = { name: string };

const CreateList = () => {
  const [form] = useForm<ListType>();

  const [isOpened, setIsOpened] = useState(false);
  const { addList } = useList();
  const handleSave = () => {
    form.submit();
  };
  const handleSubmit = (data: ListType) => {
    addList(data.name.trim());
    form.resetFields();
    handleCancel();
  };

  const handleCancel = () => {
    setIsOpened(false);
  };

  return (
    <div>
      <Button
        type="primary"
        icon={<PlusOutlined />}
        onClick={() => setIsOpened(true)}
        title="Add new list"
      />
      <Modal
        title="Add new list"
        open={isOpened}
        onOk={handleSave}
        onCancel={handleCancel}
        closable={false}
        okText="Save"
      >
        <Form form={form} onFinish={handleSubmit}>
          <Form.Item
            name={"name"}
            rules={[{ required: true, message: "Please enter a list name" }]}
          >
            <Input />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default CreateList;
