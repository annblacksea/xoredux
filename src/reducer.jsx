import { EMPTY_FIELD } from './constants';

const initialState = {
	currentPlayer: 'X',
	field: EMPTY_FIELD,
	isDraw: false,
	isGameEnded: false,
};

export const reducer = (state = initialState, action) => {
	switch (action.type) {
		case 'SET_FIELD':
			return { ...state, field: action.payload };
		case 'SET_CURRENT_PLAYER':
			return { ...state, currentPlayer: action.payload };
		case 'SET_IS_DRAW':
			return { ...state, isDraw: action.payload };
		case 'SET_IS_GAME_ENDED':
			return { ...state, isGameEnded: action.payload };
		case 'RESET_STATE':
			return { ...state, ...initialState };
		default:
			return state;
	}
};
