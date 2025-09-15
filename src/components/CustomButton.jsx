import { useSnapshot } from "valtio"
import state from "../store"

export default function CustomButton({ title, handleClick, customStyles, type }) {
	const snap = useSnapshot(state)
	const generateStyle = (type) => {
		if (type === "filled") return { color: "#fff", backgroundColor: snap.color }
	}
	return (
		<button
			className={`px-2 py-1.5 flex-1 rounded-md !text-neutral-900 ${customStyles}`}
			onClick={handleClick}
			style={generateStyle(type)}
		>
			{title}
		</button>
	)
}
