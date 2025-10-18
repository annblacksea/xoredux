import { FieldLayout } from './FieldLayout';
import { WIN_PATTERNS } from '../constants';
import { useDispatch, useSelector } from 'react-redux';
import {
	selectCurrentPlayer,
	selectField,
	selectIsDraw,
	selectIsGameEnded,
} from '../selectors';
import { setCurrentPlayer, setField, setIsDraw, setIsGameEnded } from '../actions';

export const FieldContainer = () => {
	const dispatch = useDispatch();
	const field = useSelector(selectField);
	const currentPlayer = useSelector(selectCurrentPlayer);
	const isDraw = useSelector(selectIsDraw);
	const isGameEnded = useSelector(selectIsGameEnded);

	const click = (event) => {
		if (!field[Number(event.target.dataset['id'])] && !isGameEnded) {
			const newField = field.map((element, index) =>
				index === Number(event.target.dataset['id']) ? currentPlayer : element,
			);
			dispatch(setField(newField));

			if (
				WIN_PATTERNS.some((pattern) =>
					pattern.every((num) => newField[num] === currentPlayer),
				)
			) {
				dispatch(setIsGameEnded(true));
			} else if (!isGameEnded && newField.every((chekbox) => chekbox)) {
				dispatch(setIsDraw(true));
			} else if (!isGameEnded && !isDraw) {
				dispatch(setCurrentPlayer(currentPlayer === 'X' ? 'O' : 'X'));
			}
		}
	};

	return <FieldLayout field={field} click={click} />;
};
