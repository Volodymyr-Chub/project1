import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Avatar, avatars } from './Avatar';
import './Profile.css';
import { Pressable, ScrollView, Text, TextInput, View } from 'react-native';

export function Profile({ name, onChangeName, count, avatar, onChangeAvatar, onNavigate }) {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(name);

    const [choosing, setChoosing] = useState(false);

    if (choosing) {
        return (
            <ScrollView nativeID="profile-scroll" key="avatars">
                <View nativeID="avatar-heading">
                    <Text nativeID="profile-title">Choose avatar</Text>
                    <Pressable accessibilityRole="button" accessibilityLabel="Close" nativeID="profile-editButton" onPress={() => setChoosing(false)}>
                        <Ionicons name="close" size={24} color="#faf9f6" />
                    </Pressable>
                </View>
                <View nativeID="avatar-grid">
                    {avatars.filter(item => item.skin.taps <= count).map(item => {
                        return (
                            <Pressable key={item.id} accessibilityRole="button" accessibilityLabel={item.skin.name}
                                aria-pressed={avatar.id === item.id} dataSet={{ avatarOption: 'true' }}
                                onPress={() => { onChangeAvatar(item.id); setChoosing(false); }}>
                                <Avatar avatar={item} size={86} />
                                <Text nativeID="avatar-name">{item.skin.name}</Text>
                            </Pressable>
                        );
                    })}
                </View>
            </ScrollView>
        );
    }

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
                <Pressable accessibilityRole="button" accessibilityLabel="Choose avatar" onPress={() => setChoosing(true)} nativeID="profile-avatar">
                    <Avatar avatar={avatar} size={89} />
                    <View nativeID="profile-camera"><Ionicons name="pencil" nativeID="profile-cameraIcon" /></View>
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

