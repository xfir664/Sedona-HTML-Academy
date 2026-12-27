/** Изображение в featured-карточке (первая / последняя плитка). */
export interface AdvantageItemImage {
	imgUrl: string;
	imgLabel: string;
}

/** Одна карточка блока преимуществ на главной. */
export interface AdvantageItem {
	title: string;
	description: string;
	isSpecial?: boolean;
	img?: AdvantageItemImage;
}
