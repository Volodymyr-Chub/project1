import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import './Profile.css';
import { Alert, Image, Pressable, ScrollView, Text, TextInput, View } from 'react-native';

export function Profile({ name, onChangeName, avatar, onChangeAvatar, onNavigate }) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(name);

    const chooseAvatar = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'], allowsEditing: true, aspect: [1, 1], quality: 0.3, base64: true,
            });
            if (!result.canceled && result.assets[0]?.base64) {
                onChangeAvatar(`data:image/jpeg;base64,${result.assets[0].base64}`);
            }
        } catch {
            Alert.alert('Error', 'Failed to select image. Please try again.');
        }
    };

    const saveName = () => {
        const nextName = draft.trim();
        if (nextName) onChangeName(nextName);
        else setDraft(name);
        setEditing(false);
    };

    return (
        <ScrollView nativeID="profile-scroll"  keyboardShouldPersistTaps="handled">
            <View nativeID="profile-header">
                <Text nativeID="profile-eyebrow">YOUR SPACE</Text>
                <Text nativeID="profile-title">Profile</Text>
                <Text nativeID="profile-subtitle">Welcome to your profile!</Text>
            </View>

            <View nativeID="profile-profileCard">
                <Pressable accessibilityRole="button" accessibilityLabel="Choose profile photo" onPress={chooseAvatar} nativeID="profile-avatar">
                    {avatar ? <Image source={{ uri: avatar }} nativeID="profile-avatarImage" /> : <Ionicons name="person" nativeID="profile-personIcon" />}
                    <View nativeID="profile-camera"><Ionicons name="camera" nativeID="profile-cameraIcon" /></View>
                </Pressable>
                {editing ? (
                    <View nativeID="profile-editRow">
                        <TextInput
                            accessibilityLabel="Profile name"
                            autoFocus
                            maxLength={32}
                            onChangeText={setDraft}
                            onSubmitEditing={saveName}
                            returnKeyType="done"
                            selectTextOnFocus
                            nativeID="profile-input"
                            value={draft}
                        />
                        <Pressable accessibilityRole="button" accessibilityLabel="Save name" onPress={saveName} nativeID="profile-saveButton">
                            <Ionicons name="checkmark" nativeID="profile-saveIcon" />
                        </Pressable>
                    </View>
                ) : (
                    <>
                        <View nativeID="profile-nameRow">
                            <Text nativeID="profile-name">{name}</Text>
                            <Pressable accessibilityRole="button" accessibilityLabel="Change name" onPress={() => { setDraft(name); setEditing(true); }} nativeID="profile-editButton">
                                <Ionicons name="pencil-outline" nativeID="profile-editIcon" />
                            </Pressable>
                        </View>
                    </>
                )}
            </View>

            <Text nativeID="profile-sectionTitle">EXPLORE</Text>
            <View nativeID="profile-menu">
                <MenuItem icon="wallet-outline" title="Wallet" description="View your wallet" onPress={() => onNavigate('Wallet')} />
                <View nativeID="profile-divider" />
                <MenuItem icon="settings-outline" title="Settings" description="Manage your preferences" onPress={() => onNavigate('Settings')} />
            </View>
        </ScrollView>
    );
}

function MenuItem({ icon, title, description, onPress }) {
    return (
        <Pressable accessibilityRole="button" onPress={onPress} nativeID="profile-menuItem">
            <View nativeID="profile-menuIcon"><Ionicons name={icon} nativeID="profile-menuItemIcon" /></View>
            <View nativeID="profile-menuText">
                <Text nativeID="profile-menuTitle">{title}</Text>
                <Text nativeID="profile-menuDescription">{description}</Text>
            </View>
            <Ionicons name="chevron-forward" nativeID="profile-chevronIcon" />
        </Pressable>
    );
}

