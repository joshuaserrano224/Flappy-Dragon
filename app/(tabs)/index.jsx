import AsyncStorage from '@react-native-async-storage/async-storage';
import { Audio } from 'expo-av';
import React, { useEffect, useRef, useState } from 'react';
import { Animated, Dimensions, Image, ImageBackground, Text, TouchableOpacity, TouchableWithoutFeedback, View } from 'react-native';
import DragonImage from '../../assets/images/dragon.gif';
import DungeonBg from '../../assets/images/dungeon.png';
import { styles } from '../../constants/styles';

const screenWidth = Dimensions.get('window').width;
const screenHeight = Dimensions.get('window').height;
const dragonX = 50;
const visualDragonSize = 200;
const hitboxSize = 50;
const offset = (visualDragonSize - hitboxSize) / 2;
const pipeWidth = 60;
const pipeGap = 280;
const gravity = 2;
const jumpStrength = -15;
const pipeSpeed = 5;
const groundHeight = 50;

export default function GameScreen() {
  const [gameState, setGameState] = useState('START');
  const [dragonY, setDragonY] = useState(screenHeight / 2);
  const [dragonVelocity, setDragonVelocity] = useState(0);
  const [pipes, setPipes] = useState([]);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [jumpSound, setJumpSound] = useState();
  const [crashSound, setCrashSound] = useState();
  const [bgMusic, setBgMusic] = useState();
  const [isMusicOn, setIsMusicOn] = useState(true);

  // Animated value for Start Screen glow
  const glowAnim = useRef(new Animated.Value(0.2)).current;

  useEffect(() => {
    const loadHighScore = async () => {
      const stored = await AsyncStorage.getItem('highScore');
      if (stored) setHighScore(parseInt(stored));
    };
    loadHighScore();
  }, []);

  // Set up pulsing animation loop
  useEffect(() => {
    if (gameState === 'START') {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 0.6,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(glowAnim, {
            toValue: 0.2,
            duration: 1500,
            useNativeDriver: true,
          })
        ])
      ).start();
    } else {
      glowAnim.stopAnimation();
    }
  }, [gameState, glowAnim]);

  useEffect(() => {
    async function loadSounds() {
      // NOTE: Ensure these files exist in assets/sounds/
      try {
        const { sound: jumpAudio } = await Audio.Sound.createAsync(
          require('../../assets/sounds/jump.mp3')
        );
        const { sound: crashAudio } = await Audio.Sound.createAsync(
          require('../../assets/sounds/crash.mp3')
        );
        const { sound: bgAudio } = await Audio.Sound.createAsync(
          require('../../assets/sounds/bgm.mp3')
        );
        
        await bgAudio.setIsLoopingAsync(true);
        
        setJumpSound(jumpAudio);
        setCrashSound(crashAudio);
        setBgMusic(bgAudio);
      } catch (error) {
        console.log("Error loading sounds: ", error);
      }
    }
    loadSounds();

    return () => {
      if (jumpSound) jumpSound.unloadAsync();
      if (crashSound) crashSound.unloadAsync();
      if (bgMusic) bgMusic.unloadAsync();
    };
  }, []);

  useEffect(() => {
    let gameLoop;
    if (gameState === 'PLAYING') {
      gameLoop = setInterval(() => {
        setDragonY((y) => y + dragonVelocity);
        setDragonVelocity((v) => v + gravity);

        setPipes((currentPipes) => {
          let newPipes = currentPipes.map(pipe => ({ ...pipe, x: pipe.x - pipeSpeed }));

          if (newPipes.length > 0 && newPipes[0].x < -pipeWidth) {
            newPipes.shift();
            setScore(s => s + 1);
          }

          if (newPipes.length === 0 || newPipes[newPipes.length - 1].x < screenWidth - 250) {
            // Adjust height range for better dungeon feel
            const topHeight = Math.random() * (screenHeight - pipeGap - 250) + 100;
            newPipes.push({ x: screenWidth, topHeight });
          }

          return newPipes;
        });

      }, 30);
    }
    return () => clearInterval(gameLoop);
  }, [gameState, dragonVelocity]);

  useEffect(() => {
    if (gameState === 'PLAYING') {
      if (dragonY < 0 || dragonY + hitboxSize > screenHeight - groundHeight) {
        gameOver();
      }

      pipes.forEach(pipe => {
        if (
          dragonX < pipe.x + pipeWidth &&
          dragonX + hitboxSize > pipe.x &&
          (dragonY < pipe.topHeight || dragonY + hitboxSize > pipe.topHeight + pipeGap)
        ) {
          gameOver();
        }
      });
    }
  }, [dragonY, pipes, gameState]);

  const jump = async () => {
    if (gameState === 'PLAYING') {
      setDragonVelocity(jumpStrength);
      if (jumpSound) {
        try {
          await jumpSound.replayAsync();
        } catch (e) {}
      }
    }
  };

  const startGame = async () => {
    setDragonY(screenHeight / 2);
    setDragonVelocity(0);
    setPipes([]);
    setScore(0);
    setGameState('PLAYING');
    if (bgMusic && isMusicOn) {
      try {
        await bgMusic.replayAsync();
      } catch (e) {}
    }
  };

  const gameOver = async () => {
    setGameState('GAMEOVER');
    if (bgMusic) {
      try {
        await bgMusic.stopAsync();
      } catch (e) {}
    }
    if (crashSound) {
      try {
        await crashSound.replayAsync();
      } catch (e) {}
    }
    if (score > highScore) {
      setHighScore(score);
      await AsyncStorage.setItem('highScore', score.toString());
    }
  };

  const toggleMusic = () => {
    setIsMusicOn(!isMusicOn);
  };

  return (
    <TouchableWithoutFeedback onPress={jump}>
      <View style={styles.container}>
        {/* Use DungeonBg as background image */}
        <ImageBackground source={DungeonBg} style={styles.backgroundImage} resizeMode="cover">
          
          <View style={styles.ground} />

          {/* START SCREEN - Redesigned */}
          {gameState === 'START' && (
            <View style={styles.menu}>
              <View style={styles.startScreenContent}>
                {/* Pulsing fire glow background */}
                <Animated.View style={[styles.fireGlow, { opacity: glowAnim }]} />
                
                {/* Large Dragon Preview */}
                <Image source={DragonImage} style={styles.startDragonPreview} resizeMode="contain" />
                
                <Text style={styles.title}>FLAPPY{"\n"}DRAGON</Text>
                
                {/* High Score Display */}
                <View style={styles.highScoreContainer}>
                  <Text style={styles.highScoreLabel}>Best Descending:</Text>
                  <Text style={styles.highScoreValue}>{highScore}</Text>
                </View>
                
                <TouchableOpacity style={styles.button} onPress={startGame}>
                  <Text style={styles.buttonText}>ENTER</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.musicButton} onPress={toggleMusic}>
                  <Text style={styles.musicButtonText}>Music: {isMusicOn ? 'ON' : 'OFF'}</Text>
                </TouchableOpacity>
              </View>
            </View>
          )}

          {/* GAMEPLAY SCREEN */}
          {gameState === 'PLAYING' && (
            <>
              {/* Dynamic Score Display */}
              <Text style={styles.score}>{score}</Text>
              
              <Image 
                source={DragonImage} 
                style={[
                  styles.dragon, 
                  { 
                    top: dragonY - offset, 
                    left: dragonX - offset,
                    width: visualDragonSize,
                    height: visualDragonSize 
                  }
                ]} 
                resizeMode="contain" 
              />
              
              {pipes.map((pipe, index) => (
  <React.Fragment key={index}>
    {/* --- TOP BLOOD-RED NEEDLE --- */}
    <View style={{ position: 'absolute', left: pipe.x, top: 0, alignItems: 'center', width: 60 }}>
      {/* Main Body - Deep Crimson */}
      <View style={{
        width: 28,
        height: pipe.topHeight - 80,
        backgroundColor: '#8B0000', // Deep Blood Red
        borderLeftWidth: 4,
        borderLeftColor: '#FF0000', // Bright Red highlight
        borderRightWidth: 2,
        borderRightColor: '#4d0000', // Darker shadow side
        shadowColor: '#FF0000',
        shadowOpacity: 0.9,
        shadowRadius: 15,
        elevation: 12,
      }} />

      {/* Extreme Sharp Tip */}
      <View style={{
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        borderLeftWidth: 14, 
        borderRightWidth: 14,
        borderTopWidth: 100, // Maximized sharpness
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderTopColor: '#8B0000', 
        shadowColor: '#FF4500', // Orange glow only in the shadow
        shadowOpacity: 1,
        shadowRadius: 10,
      }}>
        {/* The "Fire Nerve" - The Orange/Yellow sharpest point */}
        <View style={{
          position: 'absolute',
          top: -100,
          left: -1,
          width: 2,
          height: 95,
          backgroundColor: '#FFA500', // Glowing Orange Filament
          borderRadius: 1,
          opacity: 1,
          shadowColor: '#FFFF00', // Yellow core glow
          shadowRadius: 4,
        }} />
      </View>
    </View>

    {/* --- BOTTOM BLOOD-RED NEEDLE --- */}
    <View style={{ position: 'absolute', left: pipe.x, top: pipe.topHeight + pipeGap, alignItems: 'center', width: 60 }}>
      {/* Tip Pointing Up */}
      <View style={{
        width: 0,
        height: 0,
        backgroundColor: 'transparent',
        borderStyle: 'solid',
        borderLeftWidth: 14,
        borderRightWidth: 14,
        borderBottomWidth: 100,
        borderLeftColor: 'transparent',
        borderRightColor: 'transparent',
        borderBottomColor: '#8B0000',
        zIndex: 10,
        shadowColor: '#FF4500',
        shadowOpacity: 1,
        shadowRadius: 10,
      }}>
        {/* The "Fire Nerve" */}
        <View style={{
          position: 'absolute',
          bottom: -100,
          left: -1,
          width: 2,
          height: 95,
          backgroundColor: '#FFA500',
          borderRadius: 1,
          opacity: 1,
          shadowColor: '#FFFF00',
          shadowRadius: 4,
        }} />
      </View>

      {/* Main Body - Deep Crimson */}
      <View style={{
        width: 28,
        height: screenHeight - (pipe.topHeight + pipeGap),
        backgroundColor: '#8B0000',
        borderLeftWidth: 4,
        borderLeftColor: '#FF0000',
        borderRightWidth: 2,
        borderRightColor: '#4d0000',
        shadowColor: '#FF0000',
        shadowOpacity: 0.9,
        shadowRadius: 15,
        elevation: 12,
      }} />
    </View>
  </React.Fragment>
))}
            </>
          )}

          {/* GAME OVER SCREEN */}
          {gameState === 'GAMEOVER' && (
            <View style={styles.menu}>
              <Text style={styles.gameOverTitle}>SLAIN!</Text>
              <Text style={styles.scoreText}>Pillars Passed: {score}</Text>
              <Text style={styles.scoreText}>Deepest Descent: {highScore}</Text>
              
              <TouchableOpacity style={styles.button} onPress={startGame}>
                <Text style={styles.buttonText}>TRY AGAIN</Text>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.musicButton} onPress={toggleMusic}>
                <Text style={styles.musicButtonText}>Music: {isMusicOn ? 'ON' : 'OFF'}</Text>
              </TouchableOpacity>
            </View>
          )}
        </ImageBackground>
      </View>
    </TouchableWithoutFeedback>
  );
}