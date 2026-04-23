import { useState } from 'react';
import {
	View,
	StyleSheet,
	KeyboardAvoidingView,
	Platform,
	TextInput,
	TouchableOpacity,
	Text,
	ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { loginSchema } from '../validation/schemas';
import { commonStyles } from '../styles/commonStyles';

const LoginScreen = ({ navigation }) => {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const { login } = useAuth();

	const handleLogin = async () => {
		setError('');

		try {
			loginSchema.parse({ email, password });
		} catch (err) {
			setError(err.errors[0].message);
			return;
		}

		setLoading(true);
		try {
			const response = await authAPI.login(email, password);
			await login(response.data.token, response.data.user);
		} catch (err) {
			setError(
				err.response?.data?.message ||
				'Login failed. Please check your credentials.',
			);
		} finally {
			setLoading(false);
		}
	};

	return (
		<KeyboardAvoidingView
			behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
			style={commonStyles.centeredContainer}
		>
			<View style={commonStyles.surface}>
				<Text style={commonStyles.title}>Welcome Back</Text>
				<Text style={commonStyles.subtitle}>Sign in to manage your tasks</Text>

				{error ? <Text style={commonStyles.error}>{error}</Text> : null}

				<View style={commonStyles.inputContainer}>
					<Text style={commonStyles.label}>Email</Text>
					<TextInput
						value={email}
						onChangeText={setEmail}
						style={commonStyles.input}
						placeholder='Enter your email'
						keyboardType='email-address'
						autoCapitalize='none'
						textContentType='emailAddress'
						autoComplete='email'
						importantForAutofill='yes'
					/>
				</View>

				<View style={commonStyles.inputContainer}>
					<Text style={commonStyles.label}>Password</Text>
					<View style={commonStyles.passwordWrapper}>
						<TextInput
							value={password}
							onChangeText={setPassword}
							style={[commonStyles.input, { flex: 1, marginBottom: 0 }]}
							placeholder='Enter your password'
							secureTextEntry={!showPassword}
							textContentType='password'
							autoComplete='password'
							importantForAutofill='yes'
						/>
						<TouchableOpacity
							onPress={() => setShowPassword(!showPassword)}
							style={commonStyles.iconButton}
						>
							<MaterialCommunityIcons
								name={showPassword ? 'eye-off' : 'eye'}
								size={24}
								color='#666'
							/>
						</TouchableOpacity>
					</View>
				</View>

				<TouchableOpacity
					onPress={handleLogin}
					disabled={loading}
					style={[commonStyles.button, loading && commonStyles.buttonDisabled]}
				>
					{loading ? (
						<ActivityIndicator color='white' />
					) : (
						<Text style={commonStyles.buttonText}>Login</Text>
					)}
				</TouchableOpacity>

				<TouchableOpacity
					onPress={() => navigation.navigate('Register')}
					style={commonStyles.link}
				>
					<Text style={commonStyles.linkText}>Don't have an account? Register</Text>
				</TouchableOpacity>
			</View>
		</KeyboardAvoidingView>
	);
};

const styles = StyleSheet.create({});

export default LoginScreen;
