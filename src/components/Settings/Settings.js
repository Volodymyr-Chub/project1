import './Settings.css';
import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { Avatar } from '../Profile/Avatar';

export const defaultSettings = { tapSound: true, reactions: true, milestones: true, autoEquip: true };

const options = [
    { key: 'tapSound', icon: 'volume-medium-outline', title: 'Tap sound', detail: 'Play a sound on each tap.' },
    { key: 'reactions', icon: 'hand-left-outline', title: 'Tap reactions', detail: 'Animate the squirrel on each tap.' },
    { key: 'milestones', icon: 'trophy-outline', title: 'Reward pop-ups', detail: 'Show a message at each milestone.' },
    { key: 'autoEquip', icon: 'shirt-outline', title: 'Auto-equip skins', detail: 'Use new skins as you unlock them.' },
];

export function Settings({ settings, onChange, name, avatar, onNavigate }) {
    return (
        <ScrollView nativeID="Settings-scroll">
            <Text nativeID="Settings-eyebrow">YOUR SPACE</Text>
            <Text nativeID="Settings-title">Settings</Text>
            <Text nativeID="Settings-section">GAMEPLAY</Text>
            <View nativeID="Settings-group">
                {options.map(({ key, icon, title, detail }) => (
                    <Pressable key={key} nativeID="Settings-row" accessibilityRole="switch"
                        aria-checked={settings[key]} accessibilityLabel={title}
                        onPress={() => onChange(current => ({ ...current, [key]: !current[key] }))}>
                        <View nativeID="Settings-icon"><Ionicons name={icon} size={23} color="#faf9f6" /></View>
                        <View nativeID="Settings-copy">
                            <Text nativeID="Settings-label">{title}</Text>
                            <Text nativeID="Settings-detail">{detail}</Text>
                        </View>
                        <View nativeID="Settings-track"><View nativeID="Settings-thumb" /></View>
                    </Pressable>
                ))}
            </View>
            <Text nativeID="Settings-section">PROFILE</Text>
            <View nativeID="Settings-group">
                <Pressable nativeID="Settings-row" accessibilityRole="button" onPress={() => onNavigate('Profile')}>
                    <Avatar avatar={avatar} size={44} />
                    <View nativeID="Settings-copy">
                        <Text nativeID="Settings-label" numberOfLines={1}>{name}</Text>
                        <Text nativeID="Settings-detail">Edit name and avatar</Text>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#b0b0b0" />
                </Pressable>
            </View>
        </ScrollView>
    );
}

