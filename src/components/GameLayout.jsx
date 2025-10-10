import { InformationContainer } from './InformationContainer';
import { FieldContainer } from './FieldContainer';
import styles from './GameLayout.module.css';

export const GameLayout = () => {
	return (
		<div className={styles.container}>
			<FieldContainer />
			<InformationContainer />
		</div>
	);
};
