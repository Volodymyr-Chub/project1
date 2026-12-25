import './Bar.css';
import { Pressable, Text, View } from 'react-native';
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const items = [
    { label: 'Clicker', Icon: MaterialCommunityIcons, name: 'gesture-tap' },
    { label: 'Wallet', Icon: FontAwesome5, name: 'wallet' },
    { label: 'Settings', Icon: Ionicons, name: 'settings-outline' },
    { label: 'Profile', Icon: Ionicons, name: 'person-circle-outline' },
];

export function Bar({ activeTab = 'Clicker', onSelect }) {
    return (
        <View nativeID="Bar-bar">
            {items.map((item) => (
                <Pressable
                    key={item.label}
                    accessibilityRole="button"
                    accessibilityLabel={item.label}
                    accessibilityState={{ selected: activeTab === item.label }}
                    onPress={() => onSelect?.(item.label)}
                    nativeID="Bar-panel"
                >
                    <item.Icon name={item.name} nativeID={activeTab === item.label ? "Bar-activeIcon" : "Bar-icon"} />
                    <Text nativeID={activeTab === item.label ? "Bar-activeLabel" : "Bar-label"}>{item.label}</Text>
                </Pressable>
            ))}
        </View>
    );
}

