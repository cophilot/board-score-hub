import GameView from '../../components/GameView';
import getDefinition from './definition';

export default function ThroughTheDesertView() {
	return <GameView definition={getDefinition()} />;
}
