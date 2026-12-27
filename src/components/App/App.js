import './App.css';
import { useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View } from 'react-native';
import { Counter } from '../Counter/Counter';
import { Bar } from '../Bar/Bar';
import { Settings, defaultSettings } from '../Settings/Settings';
import { Profile } from '../Profile/Profile';
import { avatars } from '../Profile/Avatar';
import { Skins } from '../Skins/Skins';
import { skins } from '../Skins/skinData';

export default function App() {
    const [activeTab, setActiveTab] = useState('Clicker');
    const [profileName, setProfileName] = useState('Player');
    const [avatarId, setAvatarId] = useState(avatars[0].id);
    const [profileLoaded, setProfileLoaded] = useState(false);
    const [count, setCount] = useState(0);
    const avatar = avatars.find(item => item.id === avatarId && item.skin.taps <= count) ?? avatars[0];
    const [countLoaded, setCountLoaded] = useState(false);
    const [selectedSkin, setSelectedSkin] = useState(0);
    const [settings, setSettings] = useState(defaultSettings);
    const countWrites = useRef(Promise.resolve());

    useEffect(() => {
        AsyncStorage.multiGet(['clickCount', 'setCountTo248Once', 'selectedSkin', 'gameSettings']).then(async (entries) => {
            const values = Object.fromEntries(entries);
            if (values.gameSettings) {
                try {
                    const saved = JSON.parse(values.gameSettings);
                    const restored = { ...defaultSettings };
                    for (const key of Object.keys(restored)) {
                        if (typeof saved?.[key] === 'boolean') restored[key] = saved[key];
                    }
                    setSettings(restored);
                } catch {
                    setSettings(defaultSettings);
                }
            }
            let value = values.clickCount;
            if (values.setCountTo248Once !== 'done') {
                value = '248';
                await AsyncStorage.multiSet([['clickCount', value], ['setCountTo248Once', 'done']]);
            }
            const savedSkin = Number(values.selectedSkin);
            if (values.selectedSkin !== null && skins.some((skin) => skin.taps === savedSkin && skin.image && Number(value) >= skin.taps)) setSelectedSkin(savedSkin);
            else if (values.selectedSkin === null && Number(value) >= 100) setSelectedSkin(100);
            if (value !== null) {
                const saved = Number(value);
                if (Number.isSafeInteger(saved) && saved >= 0 && saved <= 1000000) setCount(saved);
            }
        }).catch(() => {}).finally(() => setCountLoaded(true));
    }, []);

    useEffect(() => {
        if (countLoaded) {
            countWrites.current = countWrites.current.then(() => AsyncStorage.setItem('clickCount', String(count))).catch(() => {});
        }
    }, [count, countLoaded]);

    useEffect(() => {
        if (countLoaded) {
            countWrites.current = countWrites.current.then(() => AsyncStorage.setItem('selectedSkin', String(selectedSkin))).catch(() => {});
        }
    }, [selectedSkin, countLoaded]);

    useEffect(() => {
        if (settings !== defaultSettings) {
            AsyncStorage.setItem('gameSettings', JSON.stringify(settings)).catch(() => {});
        }
    }, [settings]);

    useEffect(() => {
        AsyncStorage.getItem('profile').then((value) => {
            if (value) {
                const profile = JSON.parse(value);
                if (typeof profile.name === 'string' && profile.name.trim()) setProfileName(profile.name);
                const savedAvatar = String(profile.avatarId).replace(/-animated$/, '');
                if (avatars.some(item => item.id === savedAvatar)) setAvatarId(savedAvatar);
            }
        }).catch(() => {}).finally(() => setProfileLoaded(true));
    }, []);

    useEffect(() => {
        if (profileLoaded) {
            AsyncStorage.setItem('profile', JSON.stringify({ name: profileName, avatarId })).catch(() => {});
        }
    }, [profileName, avatarId, profileLoaded]);

    const renderScreen = () => {
        switch (activeTab) {
            case 'Settings': return countLoaded ? <Settings settings={settings} onChange={setSettings} name={profileName} avatar={avatar} onNavigate={setActiveTab} /> : null;
            case 'Skins': return countLoaded ? <Skins count={count} selectedSkin={selectedSkin} onSelect={setSelectedSkin} /> : null;
            case 'Profile': return profileLoaded && countLoaded ? <Profile name={profileName} onChangeName={setProfileName} count={count} avatar={avatar} onChangeAvatar={setAvatarId} onNavigate={setActiveTab} /> : null;
            default: return countLoaded ? <Counter count={count} setCount={setCount} selectedSkin={selectedSkin} setSelectedSkin={setSelectedSkin} settings={settings} /> : null;
        }
    };

    return (
        <View nativeID="App-container">
            <View nativeID="App-content">
                {renderScreen()}
            </View>
            <Bar activeTab={activeTab} onSelect={setActiveTab} />
        </View>
    );
}

