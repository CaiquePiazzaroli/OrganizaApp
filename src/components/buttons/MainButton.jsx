export default function MainButton({ text, handleClick }) {
    return (
        <button className="bg-main text-white w-full text-left px-4 py-2 rounded-md flex" onClick={handleClick}>
            <img src="src/assets/plus.svg" className="w-6 h-6 mr-1.5" />
            {text}
        </button>
    )
}