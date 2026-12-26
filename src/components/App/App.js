import './App.css';
import { useEffect, useRef, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View } from 'react-native';
import { Counter } from '../Counter/Counter';
import { Bar } from '../Bar/Bar';
import { Settings } from '../Settings/Settings';
import { Profile } from '../Profile/Profile';
import { Skins } from '../Skins/Skins';
import { skins } from '../Skins/skinData';

export default function App() {
    const [activeTab, setActiveTab] = useState('Clicker');
    const [profileName, setProfileName] = useState('Player');
    const [avatar, setAvatar] = useState(null);
    const [profileLoaded, setProfileLoaded] = useState(false);
    const [count, setCount] = useState(0);
    const [countLoaded, setCountLoaded] = useState(false);
    const [selectedSkin, setSelectedSkin] = useState(0);
    const countWrites = useRef(Promise.resolve());

    useEffect(() => {
        AsyncStorage.multiGet(['clickCount', 'setCountTo99Once', 'selectedSkin']).then(async (entries) => {
            const values = Object.fromEntries(entries);
            if (values.setCountTo99Once !== 'done') {
                await AsyncStorage.multiSet([['clickCount', '99'], ['setCountTo99Once', 'done']]);
                setCount(99);
                return;
            }
            const value = values.clickCount;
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
        AsyncStorage.getItem('profile').then((value) => {
            if (value) {
                const profile = JSON.parse(value);
                if (typeof profile.name === 'string' && profile.name.trim()) setProfileName(profile.name);
                if (typeof profile.avatar === 'string') setAvatar(profile.avatar);
            }
        }).catch(() => {}).finally(() => setProfileLoaded(true));
    }, []);

    useEffect(() => {
        if (profileLoaded) {
            AsyncStorage.setItem('profile', JSON.stringify({ name: profileName, avatar })).catch(() => {});
        }
    }, [profileName, avatar, profileLoaded]);

    const renderScreen = () => {
        switch (activeTab) {
            case 'Settings': return <Settings />;
            case 'Skins': return countLoaded ? <Skins count={count} selectedSkin={selectedSkin} onSelect={setSelectedSkin} /> : null;
            case 'Profile': return <Profile name={profileName} onChangeName={setProfileName} avatar={avatar} onChangeAvatar={setAvatar} onNavigate={setActiveTab} />;
            default: return countLoaded ? <Counter count={count} setCount={setCount} selectedSkin={selectedSkin} setSelectedSkin={setSelectedSkin} /> : null;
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

