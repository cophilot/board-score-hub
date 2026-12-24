import GameView from '../../components/GameView';
import getDefinition from './definition';

export default function TheWhiteCastleDuelView() {
	return <GameView definition={getDefinition()} />;
}
