import { Button, Modal } from "antd";
import { useState } from "react";

type Props = {
  isOpened: boolean;
  message: string;
};

const ModalMessage = ({ isOpened, message }: Props) => {
  const [isModalOpen, setIsModalOpen] = useState(isOpened);

  const handleCancel = () => {
    setIsModalOpen(false);
  };

  return (
    <Modal
      title="Oops"
      footer={
        <Button type="primary" onClick={handleCancel}>
          ok
        </Button>
      }
      open={isModalOpen}
      closeIcon={false}
    >
      <p>{message}</p>
    </Modal>
  );
};

export default ModalMessage;
