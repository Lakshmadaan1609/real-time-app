import { StyleSheet, Dimensions, Platform } from 'react-native';

// Get device dimensions for responsive design
const { width, height } = Dimensions.get('window');

// Define a consistent theme for colors, spacing, and typography
// This replaces the external theme file for a self-contained example.
const theme = {
  colors: {
    primary: '#6A1B9A', // A rich, modern purple
    textPrimary: '#FFFFFF',
    textSecondary: '#E0E0E0',
    glassBorder: 'rgba(255, 255, 255, 0.2)',
    glassBackground: 'rgba(0, 0, 0, 0.45)',
    inputBackground: 'rgba(255, 255, 255, 0.15)',
  },
  spacing: {
    sm: 8,
    md: 16,
    lg: 20,
    xl: 24,
  },
  typography: {
    title: 34,
    subtitle: 16,
    body: 18,
    weightBold: '700' as const,
    weightSemi: '600' as const,
  },
  radii: {
    md: 15,
  },
};  

export const loginStyles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  glassContainer: {
    width: width * 0.9,
    maxWidth: 400,
    padding: theme.spacing.xl,
    borderRadius: theme.radii.md + 5,
    backgroundColor: theme.colors.glassBackground,
    borderWidth: 1,
    borderColor: theme.colors.glassBorder,
    alignItems: 'center',
  },
  title: {
    fontSize: theme.typography.title,
    fontWeight: theme.typography.weightBold,
    marginBottom: theme.spacing.sm,
    textAlign: 'center',
    color: theme.colors.textPrimary,
    fontFamily: Platform.OS === 'ios' ? 'Avenir Next' : 'Roboto',
  },
  subtitle: {
    fontSize: theme.typography.subtitle,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xl + theme.spacing.md,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    backgroundColor: theme.colors.inputBackground,
    borderRadius: theme.radii.md,
    marginBottom: theme.spacing.lg,
    paddingHorizontal: theme.spacing.md,
  },
  input: {
    flex: 1,
    height: 55,
    color: theme.colors.textPrimary,
    fontSize: 16,
    marginLeft: theme.spacing.sm + 2,
  },
  button: {
    backgroundColor: theme.colors.primary,
    height: 55,
    width: '100%',
    borderRadius: theme.radii.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: theme.spacing.sm,
    // Adding a subtle shadow for depth
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  buttonText: {
    color: theme.colors.textPrimary,
    fontSize: theme.typography.body,
    fontWeight: theme.typography.weightSemi,
  },
});

export default loginStyles;

