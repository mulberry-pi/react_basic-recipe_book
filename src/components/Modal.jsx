import './Modal.css';

// Accept title and text as props
function Modal({ title, text }) {
  return (
    <div className="modal">
      <div className="modal-content">
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
    </div>
  );
}

export default Modal;