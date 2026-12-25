import './CounterDisplay.css';
import { Text } from 'react-native';

export function CounterDisplay({ value }) {
    return <Text nativeID="CounterDisplay-text">{value}</Text>;
}

