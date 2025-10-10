import { EMPTY_FIELD } from './constants';

const initialState = {
	currentPlayer: 'X',
	field: EMPTY_FIELD,
	isDraw: false,
	isGameEnded: false,
};

export const reducer = (state = initialState, { type, payload }) => {
	switch (type) {
		case 'SET_FIELD':
			return { ...state, field: payload };
		case 'SET_CURRENT_PLAYER':
			return { ...state, currentPlayer: payload };
		case 'SET_IS_DRAW':
			return { ...state, isDraw: payload };
		case 'SET_IS_GAME_ENDED':
			return { ...state, isGameEnded: payload };
		default:
			return state;
	}
};
