import './Counter.css';
import { useEffect, useRef, useState } from 'react';
import { useAudioPlayer } from 'expo-audio';
import { Image, Platform, Pressable, Text, View } from 'react-native';
import { CounterDisplay } from '../CounterDisplay/CounterDisplay';
import { skins } from '../Skins/skinData';
import { Confetti } from './Confetti';

const tapSound = require('./tap.wav');
const milestones = skins.map((skin) => skin.taps);
const rewards = skins.map((skin) => skin.name);

export function Counter({ count, setCount, selectedSkin, setSelectedSkin, settings, step = 1, max = 1000000 }) {
    const [reacting, setReacting] = useState(false);
    const [reward, setReward] = useState(null);
    const reactionTimer = useRef(null);
    const firstTap = useAudioPlayer(tapSound);
    const secondTap = useAudioPlayer(tapSound);
    const nextPlayer = useRef(0);
    const mask = useRef(null);
    const previousCount = useRef(count);
    const activeSkin = skins.find(skin => skin.taps === selectedSkin && skin.taps <= count && skin.image) ?? skins[0];
    const nextIndex = milestones.findIndex((milestone) => milestone > count);
    const completed = nextIndex === -1;
    const start = completed ? milestones[milestones.length - 1] : milestones[Math.max(0, nextIndex - 1)];
    const end = completed ? start : milestones[nextIndex];
    const progress = completed ? 1 : Math.max(0, Math.min(1, (count - start) / (end - start)));

    useEffect(() => () => clearTimeout(reactionTimer.current), []);

    useEffect(() => {
        mask.current = null;
    }, [selectedSkin]);

    useEffect(() => {
        const reachedIndex = milestones.findLastIndex((milestone) => milestone > previousCount.current && milestone <= count);
        previousCount.current = count;
        if (reachedIndex <= 0) return;
        if (settings.autoEquip && skins[reachedIndex].image) setSelectedSkin(milestones[reachedIndex]);
        if (settings.milestones) setReward(reachedIndex);
    }, [count, setSelectedSkin, settings]);

    const loadMask = () => {
        if (Platform.OS !== 'web' || reacting || mask.current) return;
        const image = document.createElement('img');
        image.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = image.naturalWidth;
            canvas.height = image.naturalHeight;
            const context = canvas.getContext('2d');
            context.drawImage(image, 0, 0);
            mask.current = { width: canvas.width, height: canvas.height, pixels: context.getImageData(0, 0, canvas.width, canvas.height).data };
        };
        const renderedImage = document.querySelector('#Counter-squirrelImage img');
        if (renderedImage) image.src = renderedImage.src;
    };

    const handleIncrement = (event) => {
        if (Platform.OS === 'web' && event.detail !== 0) {
            const imageMask = mask.current;
            if (!imageMask) return;
            const rect = event.currentTarget.getBoundingClientRect();
            const x = Math.floor((event.clientX - rect.left) / rect.width * imageMask.width);
            const y = Math.floor((event.clientY - rect.top) / rect.height * imageMask.height);
            if (x < 0 || y < 0 || x >= imageMask.width || y >= imageMask.height || imageMask.pixels[(y * imageMask.width + x) * 4 + 3] < 128) return;
        }
        setCount((prev) => Math.min(max, prev + step));
        if (settings.tapSound) {
            // Alternate players so rapid taps can overlap.
            const player = nextPlayer.current === 0 ? firstTap : secondTap;
            nextPlayer.current = 1 - nextPlayer.current;
            player.seekTo(0).catch(() => {});
            player.play();
        }
        if (!settings.reactions) return;
        setReacting(true);
        clearTimeout(reactionTimer.current);
        reactionTimer.current = setTimeout(() => setReacting(false), 200);
    };

    return (
        <View nativeID="Counter-container">
            <View nativeID="Counter-header">
                <View nativeID="Counter-progressLabels">
                    <Text nativeID="Counter-milestone">{start.toLocaleString('en-US')}</Text>
                    {!completed && (
                        <View nativeID="Counter-nextReward">
                            <Text nativeID="Counter-nextRewardLabel">Next reward</Text>
                            <Text nativeID="Counter-nextRewardName">{rewards[nextIndex]}</Text>
                        </View>
                    )}
                    <Text nativeID="Counter-nextMilestone">{end.toLocaleString('en-US')}</Text>
                </View>
                <View nativeID="Counter-progressTrack" accessibilityRole="progressbar" accessibilityLabel="Tap progress" accessibilityValue={{ min: completed ? 0 : start, max: end, now: Math.min(Math.max(count, start), end) }}>
                    <View nativeID="Counter-progressFill" style={{ width: `${progress * 100}%` }} />
                </View>
            </View>
            <View nativeID="Counter-main">
                <CounterDisplay value={count} />
                <Pressable nativeID="Counter-squirrel" accessibilityRole="button" accessibilityLabel="Tap the squirrel" onPress={handleIncrement} disabled={count >= max} dataSet={{ reacting: reacting ? 'true' : 'false', size: activeSkin.size }}>
                    <Image nativeID="Counter-squirrelImage" source={reacting ? activeSkin.tapImage : activeSkin.image} resizeMode="contain" onLoad={loadMask} />
                </Pressable>
            </View>
            {reward !== null && (
                <View nativeID="Counter-rewardOverlay" accessibilityViewIsModal>
                    <Confetti />
                    <View nativeID="Counter-rewardCard">
                        <Text nativeID="Counter-rewardEyebrow">MILESTONE REACHED</Text>
                        <Text nativeID="Counter-rewardCount">{milestones[reward].toLocaleString('en-US')} taps</Text>
                        <Text nativeID="Counter-rewardName">{rewards[reward]}</Text>
                        <Text nativeID="Counter-rewardHint">{skins[reward].image ? 'Unlocked!' : 'Reward coming soon'}</Text>
                        <Pressable nativeID="Counter-rewardClose" accessibilityRole="button" onPress={() => setReward(null)}>
                            <Text nativeID="Counter-rewardCloseText">Continue</Text>
                        </Pressable>
                    </View>
                </View>
            )}
        </View>
    );
}

