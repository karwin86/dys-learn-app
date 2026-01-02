import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, Dimensions } from 'react-native';

type BalloonTitleProps = {
  color?: string;
  repeatInterval?: number; // in milliseconds, set to 0 to disable repeat
};

const { width: screenWidth } = Dimensions.get('window');

const BalloonTitle = ({ color = '#FF6B6B', repeatInterval = 5000 }: BalloonTitleProps) => {
  const letters = 'Dys-Learn!'.split('');
  
  // Create animated values for each letter
  const animations = useRef(
    letters.map(() => ({
      bounce: new Animated.Value(0),
      scale: new Animated.Value(0),
    }))
  ).current;

  useEffect(() => {
    console.log('Starting animation...');
    
    const runAnimation = () => {
      // Reset all animations to 0
      animations.forEach(anim => {
        anim.bounce.setValue(0);
        anim.scale.setValue(0);
      });
      
      // Animate each letter one by one
      const animateLetters = animations.map((anim, index) => {
        return Animated.sequence([
          // Wait based on index (stagger effect)
          Animated.delay(index * 100),
          // Pop in and bounce
          Animated.parallel([
            // Scale up with bounce
            Animated.spring(anim.scale, {
              toValue: 1,
              friction: 3,
              tension: 40,
              useNativeDriver: true,
            }),
            // Bounce up and down
            Animated.sequence([
              Animated.spring(anim.bounce, {
                toValue: -20,
                friction: 4,
                tension: 40,
                useNativeDriver: true,
              }),
              Animated.spring(anim.bounce, {
                toValue: 0,
                friction: 4,
                tension: 40,
                useNativeDriver: true,
              }),
            ]),
          ]),
        ]);
      });

      // Run all animations
      Animated.parallel(animateLetters).start(() => {
        console.log('Animation completed!');
      });
    };
    
    // Run animation immediately
    runAnimation();
    
    // Set up repeat interval if specified
    let intervalId: ReturnType<typeof setInterval> | null = null;
    if (repeatInterval > 0) {
      intervalId = setInterval(runAnimation, repeatInterval);
    }
    
    // Cleanup interval on unmount
    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [animations, repeatInterval]);

  // Calculate responsive sizes
  const balloonWidth = Math.min(screenWidth / 12, 45);
  const balloonHeight = balloonWidth * 1.2;
  const fontSize = Math.min(screenWidth / 15, 28);

  return (
    <View style={styles.container}>
      {letters.map((letter, index) => {
        const isSpace = letter === '-';
        
        return (
          <Animated.View
            key={index}
            style={[
              styles.letterContainer,
              {
                transform: [
                  { translateY: animations[index].bounce },
                  { scale: animations[index].scale },
                ],
              },
            ]}
          >
            {!isSpace ? (
              <View style={[
                styles.balloon,
                {
                  width: balloonWidth,
                  height: balloonHeight,
                  borderRadius: balloonWidth / 2,
                }
              ]}>
                {/* Balloon shine effect */}
                <View style={[
                  styles.balloonShine,
                  {
                    width: balloonWidth * 0.3,
                    height: balloonHeight * 0.33,
                    top: balloonHeight * 0.15,
                    left: balloonWidth * 0.3,
                  }
                ]} />
                <Text style={[styles.letter, { color, fontSize }]}>
                  {letter}
                </Text>
              </View>
            ) : (
              <Text style={[styles.letter, styles.dash, { color, fontSize }]}>
                {letter}
              </Text>
            )}
          </Animated.View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 20,
    flexWrap: 'wrap',
    paddingHorizontal: 10,
  },
  letterContainer: {
    marginHorizontal: 1,
  },
  balloon: {
    backgroundColor: '#FFE5E5',
    borderBottomLeftRadius: 5,
    borderBottomRightRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    // Shadow for depth
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 6,
    // Gradient-like border
    borderWidth: 2,
    borderColor: 'rgba(255, 107, 107, 0.3)',
  },
  balloonShine: {
    position: 'absolute',
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 10,
  },
  letter: {
    fontWeight: 'bold',
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 2 },
    textShadowRadius: 3,
  },
  dash: {
    marginHorizontal: 3,
  },
});

export default BalloonTitle;