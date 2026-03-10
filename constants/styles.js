import { Dimensions, StyleSheet } from 'react-native';

const screenHeight = Dimensions.get('window').height;

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000', // Solid black base
    overflow: 'hidden',
  },
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  // --- New Start Screen Styles ---
  menu: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.85)', // Darker overlay for dramatic effect
    zIndex: 10,
    padding: 20,
  },
  startScreenContent: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  fireGlow: {
    position: 'absolute',
    width: 250,
    height: 250,
    backgroundColor: '#ff4500',
    borderRadius: 125,
    opacity: 0.3, // We will animate this pulsing
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 50,
    shadowOpacity: 1,
  },
  startDragonPreview: {
    width: 220, // Huge dragon on start screen
    height: 220,
    marginBottom: -40, // Bring title closer
    marginTop: -20,
    zIndex: 2,
  },
  title: {
    fontSize: 50,
    fontWeight: '900',
    color: '#FFD700', // Gold Title
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 3,
    marginBottom: 10,
    textShadowColor: '#ff0000', // Red glow shadow
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 15,
    zIndex: 3,
  },
  // --- Game Over/General Menu Styles ---
  gameOverTitle: {
    fontSize: 55,
    fontWeight: '900',
    color: '#8b0000', // Deep blood red
    marginBottom: 20,
    textShadowColor: 'black',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 2,
  },
  scoreText: {
    fontSize: 28,
    color: '#e0e0e0',
    marginBottom: 10,
    fontWeight: 'bold',
    textShadowColor: 'black',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },
  highScoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginTop: 10,
    marginBottom: 20,
    borderColor: '#FFD700',
    borderWidth: 1,
  },
  highScoreLabel: {
    color: '#FFD700',
    fontWeight: 'bold',
    fontSize: 16,
    textTransform: 'uppercase',
  },
  highScoreValue: {
    color: 'white',
    fontSize: 22,
    fontWeight: '900',
    marginLeft: 10,
  },
  // --- Buttons ---
  button: {
    backgroundColor: '#8b0000',
    paddingVertical: 18,
    paddingHorizontal: 60,
    borderRadius: 10,
    marginTop: 10,
    borderWidth: 4,
    borderColor: '#FFD700', // Gold border for main button
    shadowColor: '#ff4500',
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 5,
    shadowOpacity: 0.8,
  },
  buttonText: {
    color: 'white',
    fontSize: 28,
    fontWeight: '900',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  musicButton: {
    backgroundColor: '#1a1a1a',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    marginTop: 25,
    borderWidth: 2,
    borderColor: '#4f4f4f',
  },
  musicButtonText: {
    color: '#d3d3d3',
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
  },
  // --- Gameplay Elements ---
  dragon: {
    position: 'absolute',
    zIndex: 5,
  },
  // --- Red Obsidian Pipe Design ---
  pipeBody: {
    position: 'absolute',
    width: 60,
    backgroundColor: '#4a0000', // Base dark red
    borderLeftWidth: 5,
    borderLeftColor: '#7f0000', // Lighter red "highlight" side
    borderRightWidth: 5,
    borderRightColor: '#2a0000', // Shaded side
    borderTopWidth: 2,
    borderTopColor: '#000', // Edges
    borderBottomWidth: 2,
    borderBottomColor: '#000',
    // Interior gradient effect using shadow hack
    shadowColor: '#ff0000',
    shadowOffset: { width: 0, height: 0 },
    shadowRadius: 10,
    shadowOpacity: 0.3, 
  },
  pipeCap: {
    position: 'absolute',
    width: 74, // Wider cap
    height: 30, // Tall cap
    backgroundColor: '#7f0000', // Brighter red for cap
    borderRadius: 4,
    borderWidth: 3,
    borderColor: '#000',
    // Metallic rim effect
    borderTopColor: '#b00000',
    borderBottomColor: '#2a0000',
  },
  // Inner structure of cap for detail
  pipeCapInner: {
    position: 'absolute',
    top: 5,
    left: 5,
    right: 5,
    bottom: 5,
    backgroundColor: '#4a0000',
    borderColor: '#000',
    borderWidth: 1,
    borderRadius: 2,
  },
  score: {
    position: 'absolute',
    top: 80,
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: 70,
    fontWeight: '900',
    color: '#FFD700', // Gold score
    zIndex: 6,
    textShadowColor: 'black',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 1,
  },
  ground: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
    height: 50,
    backgroundColor: '#0a0a0a',
    borderTopWidth: 8,
    borderTopColor: '#4a0000', // Matched to new pipes
    zIndex: 4,
  },
});