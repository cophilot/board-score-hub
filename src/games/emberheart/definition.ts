import { GameDef } from '../../core/types/GameDef';
import { RowDef } from '../../core/types/RowDef';
import { WinMode } from '../../core/types/WinMode';
import PathUtils from '../../core/utils/PathUtils';

/**
 * This is the definition for the Emberheart game.
 * @author cophilot
 * @version 1.0.0
 * @created 2026-11-23
 */
export default function getDefinition(): GameDef {
	const gameTitle = 'Emberheart';
	const pu = new PathUtils(gameTitle);

	const rows = [
		{
			id: 'dragons',
			name: 'Dragons',
			description:
				'The Glory value of each of your Dragons, regardless of whether they are attached or not.',
			icon: pu.getAbsoluteImagePath('dragon'),
		},
		{
			id: 'attribute',
			name: 'Attribute track',
			description:
				'The highest unlocked Glory value on each Attribute track (Glory values within a single track do not accumulate).',
			icon: pu.getAbsoluteImagePath('attribute'),
		},
		{
			id: 'hero',
			name: 'Hero cards',
			description:
				'The Glory value of each Hero card, provided that a Dragon of the matching color is attached and the scoring condition is met.',
			icon: pu.getAbsoluteImagePath('hero'),
		},
		{
			id: 'garrison',
			name: 'Garrison cards',
			description: 'The Glory value of each completed Garrison card.',
			icon: pu.getAbsoluteImagePath('garrison'),
		},
		{
			id: 'flame',
			name: 'Flame position',
			description:
				'The final position of your Flame marker on the Flame track.',
			icon: pu.getAbsoluteImagePath('flame'),
		},
	];

	return {
		title: gameTitle,
		banner:
			'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUefbf92TSr0kIvgLBK-khqH8tERhrX_2m--9-hEui4g&s=10',
		altTitles: ['Glutherz'],
		url: 'https://boardgamegeek.com/boardgame/452817/emberheart',
		rulesUrl:
			'https://preorder.mindclashgames.com/wp-content/uploads/2025/09/Emberheart-rulebook_final-web-sized.pdf',
		bgColor: '#4B3B24',
		fontColor: '#FDFCF5',
		primaryColor: '#FAD32F',
		secondaryColor: '#65394A',
		playerSizes: [2, 3, 4],
		winMode: WinMode.MOST,
		rows: copyAndModifyRows(rows, 'basic'),
		extensions: {
			'Flame Variant': {
				excludeRows: [
					'dragons-basic',
					'attribute-basic',
					'hero-basic',
					'garrison-basic',
					'flame-basic',
				],
				rows: [
					getFlameVariantRoundRow(pu, 'I', 'flame-variant-r1'),
					getFlameVariantRoundRow(pu, 'II'),
					getFlameVariantRoundRow(pu, 'III'),
					getFlameVariantRoundRow(pu, 'IV'),
					getFlameVariantRoundRow(pu, 'V'),
					...copyAndModifyRows(rows, 'flame-variant'),
				],
			},
		},
		labels: [
			{
				beforeID: 'dragons-flame-variant',
				label: 'End Game',
			},
			{
				beforeID: 'flame-variant-r1',
				label: 'During Game',
			},
		],
	};
}

const copyAndModifyRows = (rows: RowDef[], idAppend: string): RowDef[] => {
	return rows.map((row) => {
		const newRow: RowDef = { ...row };
		newRow.id = `${row.id}-${idAppend}`;
		return newRow;
	});
};

const getFlameVariantRoundRow = (
	pu: PathUtils,
	round: string,
	id = '',
): RowDef => {
	return {
		id: id,
		name: 'Flame position after Round ' + round,
		description:
			'Gain or loose points based on how far your Flame marker is on the Flame track from the starting position after Round ' +
			round +
			'.',
		icon: pu.getAbsoluteImagePath('flame'),
		iconText: {
			text: round,
			color: '#fad233',
			outlineColor: '#4b3b24',
		},
	};
};
