import './Skins.css';
import { Image, Pressable, ScrollView, Text, View } from 'react-native';
import { skins } from './skinData';

const placeholder = require('../Counter/squirrel.png');

export function Skins({ count, selectedSkin, onSelect }) {
    return (
        <ScrollView nativeID="Skins-scroll">
            <View nativeID="Skins-content">
                <Text nativeID="Skins-title">Skins</Text>
                <View nativeID="Skins-grid">
                    {skins.map((skin) => {
                        const unlocked = count >= skin.taps && Boolean(skin.image);
                        return (
                            <Pressable nativeID="Skins-card" key={skin.taps} accessibilityRole="button" accessibilityLabel={skin.name} accessibilityState={{ disabled: !unlocked, selected: unlocked && selectedSkin === skin.taps }} disabled={!unlocked} onPress={() => onSelect(skin.taps)}>
                                <View nativeID="Skins-imageWrap">
                                    <Image nativeID={unlocked ? 'Skins-image' : 'Skins-lockedImage'} source={unlocked ? skin.image : placeholder} resizeMode="contain" />
                                    {!unlocked && <Text nativeID="Skins-question">?</Text>}
                                </View>
                                <Text nativeID="Skins-name">{skin.name}</Text>
                                <Text nativeID="Skins-status">{unlocked ? (selectedSkin === skin.taps ? 'Selected' : 'Select') : count >= skin.taps ? 'Coming soon' : `${skin.taps.toLocaleString('en-US')} taps`}</Text>
                            </Pressable>
                        );
                    })}
                </View>
            </View>
        </ScrollView>
    );
}
