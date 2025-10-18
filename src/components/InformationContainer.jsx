import { InformationLayout } from './InformationLayout';
import { useDispatch, useSelector } from 'react-redux';
import { selectCurrentPlayer, selectIsDraw, selectIsGameEnded } from '../selectors';
import { resetState } from '../actions/reset-state';

export const InformationContainer = () => {
	const dispatch = useDispatch();
	const currentPlayer = useSelector(selectCurrentPlayer);
	const isDraw = useSelector(selectIsDraw);
	const isGameEnded = useSelector(selectIsGameEnded);

	let text;

	if (isDraw) {
		text = 'Ничья';
	} else if (isGameEnded) {
		text = `Победа: ${currentPlayer}`;
	} else if (isGameEnded === false) {
		text = `Ходит: ${currentPlayer}`;
	}

	const startAgain = () => {
		dispatch(resetState);
	};

	return <InformationLayout text={text} click={startAgain} />;
};
