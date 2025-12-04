import { Toast, ToastContainer } from "react-bootstrap";

export default function ToastMessage({ toast, setToast }) {
  return (
    <ToastContainer position="top-end" className="p-3">
      <Toast
        onClose={() => setToast({ ...toast, show: false })}
        show={toast.show}
        delay={2000}
        autohide
        bg="success"
      >
        <Toast.Body className="text-white">{toast.msg}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
}
