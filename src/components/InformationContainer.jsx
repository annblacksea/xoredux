import { InformationLayout } from './InformationLayout';
import { useEffect, useState } from 'react';
import { store } from '../store';
import { EMPTY_FIELD } from '../constants';

export const InformationContainer = () => {
	const [currentPlayer, setCurrentPlayer] = useState(
		() => store.getState().currentPlayer,
	);
	const [isDraw, setIsDraw] = useState(() => store.getState().isDraw);
	const [isGameEnded, setIsGameEnded] = useState(() => store.getState().isGameEnded);

	useEffect(() => {
		const unsubscribe = store.subscribe(() => {
			setCurrentPlayer(store.getState().currentPlayer);
			setIsDraw(store.getState().isDraw);
			setIsGameEnded(store.getState().isGameEnded);
		});
		return unsubscribe;
	}, []);

	let text;

	if (isDraw) {
		text = 'Ничья';
	} else if (isGameEnded) {
		text = `Победа: ${currentPlayer}`;
	} else if (isGameEnded === false) {
		text = `Ходит: ${currentPlayer}`;
	}

	const startAgain = () => {
		store.dispatch({ type: 'SET_CURRENT_PLAYER', payload: 'X' });
		store.dispatch({ type: 'SET_IS_GAME_ENDED', payload: false });
		store.dispatch({ type: 'SET_IS_DRAW', payload: false });
		store.dispatch({
			type: 'SET_FIELD',
			payload: EMPTY_FIELD,
		});
	};

	return <InformationLayout text={text} click={startAgain} />;
};
