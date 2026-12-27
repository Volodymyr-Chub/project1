import LottieView from 'lottie-react-native';
import { View } from 'react-native';
import animationData from './confetti.json';

export function Confetti() {
    return (
        <View pointerEvents="none" style={{ position: 'absolute', width: '100%', height: '100%', alignItems: 'center', justifyContent: 'center' }} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
            <LottieView source={animationData} autoPlay loop={false} style={{ width: '100%', aspectRatio: 1 }} />
        </View>
    );
}
