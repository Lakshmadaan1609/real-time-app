import React, { useState, useCallback } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  SafeAreaView, 
  Alert,
  ActivityIndicator,
  NativeSyntheticEvent,
  TextInputSubmitEditingEventData 
} from 'react-native';
import loginStyles from '../styles/login';
import { login as loginRequest } from '../services/auth';

import type { StackNavigationProp } from '@react-navigation/stack';

type RootStackParamList = {
  Login: undefined;
  Home: undefined;
};

type LoginScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Login'>;

interface Props {
  navigation: LoginScreenNavigationProp;
}

const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({
    username: '',
    password: ''
  });

  // Validation function
  const validateInputs = useCallback(() => {
    const newErrors = { username: '', password: '' };
    let isValid = true;

    if (!credentials.username.trim()) {
      newErrors.username = 'Username is required';
      isValid = false;
    } else if (credentials.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
      isValid = false;
    }

    if (!credentials.password) {
      newErrors.password = 'Password is required';
      isValid = false;
    } else if (credentials.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  }, [credentials]);

  // Handle input changes
  const handleInputChange = useCallback((field: 'username' | 'password', value: string) => {
    setCredentials(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  }, [errors]);

  // Handle login submission
  const handleLogin = useCallback(async () => {
    if (!validateInputs()) {
      return;
    }

    setIsLoading(true);
    
    try {
      const res = await loginRequest({ username: credentials.username, password: credentials.password });
      if (res?.accessToken) {
        navigation.replace('Home');
      }
    } catch (error) {
      Alert.alert(
        'Login Failed',
        'Invalid username or password. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsLoading(false);
    }
  }, [credentials, navigation, validateInputs]);

  // Handle form submission on Enter (if keyboard has submit button)
  const handleSubmitEditing = useCallback((_e: NativeSyntheticEvent<TextInputSubmitEditingEventData>) => {
    handleLogin();
  }, [handleLogin]);

  const isFormValid = credentials.username.trim() && credentials.password;

  return (
    <SafeAreaView style={loginStyles.backgroundImage}>
      <View style={loginStyles.container}>
        <View style={loginStyles.glassContainer}>
          <Text style={loginStyles.title}>Welcome Back</Text>
          <Text style={loginStyles.subtitle}>Sign in to continue</Text>

          <View style={loginStyles.inputContainer}>
            <TextInput
              style={loginStyles.input}
              placeholder="Username"
              placeholderTextColor="#E0E0E0"
              value={credentials.username}
              onChangeText={(value) => handleInputChange('username', value)}
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="next"
              editable={!isLoading}
              maxLength={50}
            />
          </View>
          {errors.username ? (
            <Text style={loginStyles.buttonText}>{errors.username}</Text>
          ) : null}

          <View style={loginStyles.inputContainer}>
            <TextInput
              style={loginStyles.input}
              placeholder="Password"
              placeholderTextColor="#E0E0E0"
              value={credentials.password}
              onChangeText={(value) => handleInputChange('password', value)}
              secureTextEntry
              returnKeyType="done"
              onSubmitEditing={handleSubmitEditing}
              editable={!isLoading}
              maxLength={100}
            />
          </View>
          {errors.password ? (
            <Text style={loginStyles.buttonText}>{errors.password}</Text>
          ) : null}

          <TouchableOpacity
            style={loginStyles.button}
            onPress={handleLogin}
            disabled={!isFormValid || isLoading}
            activeOpacity={0.7}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" size="small" />
            ) : (
              <Text style={loginStyles.buttonText}>Login</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LoginScreen;