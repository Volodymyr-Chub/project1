import './Counter.css';
import { useState } from 'react';
import { View } from 'react-native';
import { CounterButton } from '../CounterButton/CounterButton';
import { CounterDisplay } from '../CounterDisplay/CounterDisplay';

export function Counter({ initialValue = 0, min = 0, step = 1, max = 1000000 }) {
    const resetValue = Math.max(min, initialValue);
    const [count, setCount] = useState(() => resetValue);

    const handleIncrement = () => {
        setCount((prev) => Math.min(max, prev + step));
    };

    const handleDecrement = () => {
        setCount((prev) => Math.max(min, prev - step));
    };

    return (
        <View nativeID="Counter-container">
            <CounterButton label="+" onPress={handleIncrement} disabled={count >= max} />
            <CounterDisplay value={count} />
            <CounterButton label="-" onPress={handleDecrement} disabled={count <= min} />
            <CounterButton label="Restart" accessibilityLabel="Restart count" onPress={() => setCount(resetValue)} variant="restart" />
        </View>
    );
}

