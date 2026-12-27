import type { AdvantageItem } from "../_interface/advantage-item";
import cityPhoto from "/imgs/advantages/city.jpg";
import devilBridgePhoto from "/imgs/advantages/devil-bridge.jpg";

/** Статический контент для MainAdvantages. */
export const advantagesItems: AdvantageItem[] = [
	{
		title: "Настоящий городок",
		description: "Седона — не аттракцион для туристов, там течёт своя жизнь",
		isSpecial: true,
		img: {
			imgUrl: cityPhoto,
			imgLabel: "Настоящий городок",
		},
	},
	{
		title: "Небольшая площадь",
		description: "Все достопримечательности находятся очень близко",
	},
	{
		title: "Красивая дорога",
		description: "Ехать в Седону из Лас-Вегаса совсем не скучно!",
	},
	{
		title: "Мало туристов",
		description: "Большинство едет в Гранд Каньон и толпится там",
	},
	{
		title: "Там есть мост дьявола",
		description: "Да, по нему можно пройти! Если вы осмелитесь, разумеется",
		isSpecial: true,
		img: {
			imgUrl: devilBridgePhoto,
			imgLabel: "Мост дьявола",
		},
	},
];
