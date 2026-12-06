
import "./Button.css";

function Button({ label, extraClass, onClick }) {
    return (
        <button
            type="button"
            className={"calc-button " + (extraClass || "")}
            onClick={onClick}
        >
            {label}
        </button>
    );
}

export default Button;
