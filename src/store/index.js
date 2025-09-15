import { proxy } from "valtio"

const state = proxy({
	intro: true,
	color: "#EFBD48",
	isLogoTexture: true,
	isFullTexture: false,
	logoDecal: "./AI2.ico",
	fullDecal: "./threejs.png",
})

export default state
