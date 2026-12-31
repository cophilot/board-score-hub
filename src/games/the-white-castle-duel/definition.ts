import { GameDef } from '../../core/types/GameDef';
import { WinMode } from '../../core/types/WinMode';
import PathUtils from '../../core/utils/PathUtils';

/**
 * This is the definition for the The White Castle Duel game.
 * @author cophilot
 * @version 1.0.0
 * @created 2026-12-24
 */
export default function getDefinition(): GameDef {
	const ogGameTitle = 'The White Castle';
	const gameTitle = ogGameTitle + ' Duel';
	const ogPu = new PathUtils(ogGameTitle);
	const pu = new PathUtils(gameTitle);

	return {
		title: gameTitle,
		url: 'https://boardgamegeek.com/boardgame/438936/the-white-castle-duel',
		rulesUrl: 'https://boardgamegeek.com/filepage/306207/rulebook-in-english',
		bgColor: '#e1d4c3',
		fontColor: '#2e2e3c',
		primaryColor: '#204768',
		secondaryColor: '#feda67',
		//fontFamily: FontUtils.getHandwritingFont(),
		//stripeColor: '#000',
		playerSizes: [2],
		winMode: WinMode.MOST,
		rows: [
			{
				name: 'Clan Points',
				icon: ogPu.getAbsoluteImagePath('clan-points'),
				description: 'Clan points that you earned during the game.',
			},
			{
				name: 'Nobori flags',
				description:
					'A multiplier of 1, 2, or 3 Clan Points per Nobori flag is granted depending on what level of the Castle your Courtier has reached,with your total number of Nobori flag icons being multiplied by the number of the level achieved.',
				icon: pu.getAbsoluteImagePath('flag'),
			},
			{
				name: 'Katanas and Kabutos',
				icon: pu.getAbsoluteImagePath('katanas-kabutos'),
				description:
					'1 or 2 Clan Point is granted for each Clan Seal you have in the Training Yards, multiplied by your total number of katana and kabutos icons.',
			},
			{
				name: 'Origami',
				icon: pu.getAbsoluteImagePath('origami'),
				description:
					'Multiply your total number of blue origami cranes by your total number of white origami cranes.',
			},
			{
				name: 'Coins',
				icon: ogPu.getAbsoluteImagePath('coins'),
				description: 'Get 1 point for every 5 coins you have.',
			},
			{
				id: 'resources',
				name: 'Resources',
				icon: ogPu.getAbsoluteImagePath('resources'),
				description: 'Get points for resources you have left.',
			},
			{
				name: '3 Points Crane',
				icon: pu.getAbsoluteImagePath('3'),
				description: 'Get 3 points if you have the 3 points crane.',
				checkValue: 3,
				exclusiveCheck: true,
			},
			{
				name: '7 Points Crane',
				icon: pu.getAbsoluteImagePath('7'),
				description: 'Get 7 points if you have the 7 points crane.',
				checkValue: 7,
				exclusiveCheck: true,
			},
		],
	};
}
