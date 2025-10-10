import { FieldLayout } from './FieldLayout';
import { store } from '../store';
import { useEffect, useState } from 'react';
import { WIN_PATTERNS } from '../constants';

export const FieldContainer = () => {
	const [field, setField] = useState(() => store.getState().field);
	const [currentPlayer, setCurrentPlayer] = useState(
		() => store.getState().currentPlayer,
	);
	const [isDraw, setIsDraw] = useState(() => store.getState().isDraw);
	const [isGameEnded, setIsGameEnded] = useState(() => store.getState().isGameEnded);

	useEffect(() => {
		const unsubscribe = store.subscribe(() => {
			setField(store.getState().field);
			setCurrentPlayer(store.getState().currentPlayer);
			setIsDraw(store.getState().isDraw);
			setIsGameEnded(store.getState().isGameEnded);
		});
		return unsubscribe;
	}, []);

	const click = (event) => {
		if (!field[Number(event.target.dataset['id'])] && !isGameEnded) {
			const newField = field.map((element, index) =>
				index === Number(event.target.dataset['id']) ? currentPlayer : element,
			);
			store.dispatch({ type: 'SET_FIELD', payload: newField });

			if (
				WIN_PATTERNS.some((pattern) =>
					pattern.every((num) => newField[num] === currentPlayer),
				)
			) {
				store.dispatch({ type: 'SET_IS_GAME_ENDED', payload: true });
			} else if (!isGameEnded && newField.every((chekbox) => chekbox)) {
				store.dispatch({ type: 'SET_IS_DRAW', payload: true });
			} else if (!isGameEnded && !isDraw) {
				store.dispatch({
					type: 'SET_CURRENT_PLAYER',
					payload: currentPlayer === 'X' ? 'O' : 'X',
				});
			}
		}
	};

	return <FieldLayout field={field} click={click} />;
};
