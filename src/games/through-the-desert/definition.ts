import { GameDef } from '../../core/types/GameDef';
import { WinMode } from '../../core/types/WinMode';

/**
 * This is the definition for the Through the Desert game.
 * @author cophilot
 * @version 1.0.0
 * @created 2026-12-17
 */
export default function getDefinition(): GameDef {
	const gameTitle = 'Through the Desert';

	return {
		title: gameTitle,
		altTitles: [
			'Durch die Wüste',
			'À travers le désert',
			'A través del desierto',
		],
		banner:
			'https://img.magnific.com/free-photo/beautiful-view-tranquil-desert-clear-sky-captured-morocco_181624-8496.jpg?semt=ais_hybrid&w=740&q=80',
		url: 'https://boardgamegeek.com/boardgame/503/through-the-desert',
		rulesUrl:
			'https://boardgamegeek.com/filepage/279280/through-the-desert-2024-allplay-rulebook',
		bgColor: '#ffe2ca',
		fontColor: '#2c2e35',
		primaryColor: '#d5513a',
		secondaryColor: '#44c1bd',
		playerSizes: [2, 3, 4, 5],
		winMode: WinMode.MOST,
		rows: [
			{
				name: 'Largest Caravan',
				description:
					'10 points if you have the largest caravan of camels in a color. 5 Points each if tied for largest caravan.',
			},
			{
				name: 'Watering Holes',
				description:
					'Points from watering holes tokens collected during the game.',
			},
			{
				name: 'Oases',
				description: 'Points from oases tokens collected during the game.',
			},
			{
				name: 'Enclosed Hexes',
				description:
					'One point for each hex that is completely enclosed by your caravans.',
			},
		],
	};
}
