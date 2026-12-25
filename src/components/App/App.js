import './App.css';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View } from 'react-native';
import { Counter } from '../Counter/Counter';
import { Bar } from '../Bar/Bar';
import { Wallet } from '../Wallet/Wallet';
import { Settings } from '../Settings/Settings';
import { Profile } from '../Profile/Profile';

export default function App() {
    const [activeTab, setActiveTab] = useState('Clicker');
    const [profileName, setProfileName] = useState('Player');
    const [avatar, setAvatar] = useState(null);
    const [profileLoaded, setProfileLoaded] = useState(false);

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
            case 'Wallet': return <Wallet />;
            case 'Settings': return <Settings />;
            case 'Profile': return <Profile name={profileName} onChangeName={setProfileName} avatar={avatar} onChangeAvatar={setAvatar} onNavigate={setActiveTab} />;
            default: return <Counter min={0} />;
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

