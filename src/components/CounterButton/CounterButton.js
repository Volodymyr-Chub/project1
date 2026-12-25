import './CounterButton.css';
import { Pressable, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

export function CounterButton({ label, accessibilityLabel, onPress, disabled = false, variant }) {
    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel ?? (label === '+' ? 'Increase count' : 'Decrease count')}
            onPress={onPress}
            disabled={disabled}
            nativeID={variant === 'restart' ? "CounterButton-restartButton" : "CounterButton-button"}
        >
            {variant === 'restart' && <MaterialCommunityIcons name="restart" nativeID="CounterButton-restartIcon" />}
            <Text nativeID={variant === 'restart' ? "CounterButton-restartLabel" : "CounterButton-label"}>{label}</Text>
        </Pressable>
    );
}

