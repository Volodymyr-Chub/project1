import './Bar.css';
import { Pressable, Text, View } from 'react-native';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const items = [
    { label: 'Clicker', Icon: MaterialCommunityIcons, name: 'gesture-tap' },
    { label: 'Wallet', Icon: FontAwesome5, name: 'wallet' },
    { label: 'Skins', Icon: Ionicons, name: 'color-palette-outline' },
    { label: 'Profile', Icon: Ionicons, name: 'person-circle-outline' },
];

export function Bar({ activeTab = 'Clicker', onSelect }) {
    return (
        <View nativeID="Bar-bar">
            {items.map((item) => {
                const selected = activeTab === item.label || (activeTab === 'Settings' && item.label === 'Profile');
                return (
                <Pressable
                    key={item.label}
                    accessibilityRole="button"
                    accessibilityLabel={item.label}
                    accessibilityState={{ selected }}
                    onPress={() => onSelect?.(item.label)}
                    nativeID="Bar-panel"
                >
                    <item.Icon name={item.name} nativeID={selected ? "Bar-activeIcon" : "Bar-icon"} />
                    <Text nativeID={selected ? "Bar-activeLabel" : "Bar-label"}>{item.label}</Text>
                </Pressable>
            );})}
        </View>
    );
}

