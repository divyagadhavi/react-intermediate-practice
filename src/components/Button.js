import "./Button.css";

function Button({ text, color = "primary", size = "medium", onClick, type }) {
  return (
    <button
      className={`btn ${color} ${size}`}
      onClick={onClick}
      type={type}
    >
      {text}
    </button>
  );
}

export default Button;
