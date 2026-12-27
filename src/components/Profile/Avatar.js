import { Image, View } from 'react-native';
import { skins } from '../Skins/skinData';

export const avatars = skins.filter(skin => skin.image).map(skin => ({ id: String(skin.taps), skin }));

export function Avatar({ avatar, size }) {
    const { skin } = avatar;
    const width = size * (skin.size === 'square' ? 1.65 : 1.36);
    const height = skin.size === 'square' ? width : width * 4 / 3;
    const frame = {
        position: 'absolute', width, height,
        left: size / 2 - width * (skin.size === 'square' ? .42 : .4),
        top: size / 2 - height * (skin.size === 'square' ? .29 : .32),
    };
    return (
        <View style={{ width: size, height: size, borderRadius: size / 2, overflow: 'hidden', backgroundColor: '#272727' }}>
            <Image source={skin.image} style={frame} />
        </View>
    );
}
