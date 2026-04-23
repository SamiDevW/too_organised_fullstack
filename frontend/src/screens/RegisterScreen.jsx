import { useState } from 'react';
import {
	View,
	StyleSheet,
	KeyboardAvoidingView,
	Platform,
	ScrollView,
	TextInput,
	TouchableOpacity,
	Text,
	ActivityIndicator,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { authAPI } from '../services/api';
import { registerSchema } from '../validation/schemas';
import { commonStyles } from '../styles/commonStyles';

const RegisterScreen = ({ navigation }) => {
	const [username, setUsername] = useState('');
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [confirmPassword, setConfirmPassword] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);
	const [showPassword, setShowPassword] = useState(false);
	const [showConfirmPassword, setShowConfirmPassword] = useState(false);

	const handleRegister = async () => {
		setError('');

		try {
			registerSchema.parse({ username, email, password });
		} catch (err) {
			setError(err.errors[0].message);
			return;
		}

		if (password !== confirmPassword) {
			setError('Passwords do not match');
			return;
		}

		setLoading(true);
		try {
			await authAPI.register(username, email, password);
			navigation.navigate('Login');
		} catch (err) {
			setError(err.response?.data?.message || 'Registration failed.');
		} finally {
			setLoading(false);
		}
	};

	return (
		<KeyboardAvoidingView
			behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
			style={commonStyles.container}
		>
			<ScrollView
				contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
				keyboardShouldPersistTaps='handled'
			>
				<View style={commonStyles.surface}>
					<Text style={commonStyles.title}>Create Account</Text>
					<Text style={commonStyles.subtitle}>Join us and stay organized</Text>

					{error ? <Text style={commonStyles.error}>{error}</Text> : null}

					<View style={commonStyles.inputContainer}>
						<Text style={commonStyles.label}>Username</Text>
						<TextInput
							value={username}
							onChangeText={setUsername}
							style={commonStyles.input}
							placeholder='Enter your username'
							textContentType='username'
							autoComplete='username'
							importantForAutofill='yes'
						/>
					</View>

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
								textContentType='newPassword'
								autoComplete='new-password'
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

					<View style={commonStyles.inputContainer}>
						<Text style={commonStyles.label}>Confirm Password</Text>
						<View style={commonStyles.passwordWrapper}>
							<TextInput
								value={confirmPassword}
								onChangeText={setConfirmPassword}
								style={[commonStyles.input, { flex: 1, marginBottom: 0 }]}
								placeholder='Confirm your password'
								secureTextEntry={!showConfirmPassword}
								textContentType='newPassword'
								autoComplete='new-password'
								importantForAutofill='yes'
							/>
							<TouchableOpacity
								onPress={() => setShowConfirmPassword(!showConfirmPassword)}
								style={commonStyles.iconButton}
							>
								<MaterialCommunityIcons
									name={showConfirmPassword ? 'eye-off' : 'eye'}
									size={24}
									color='#666'
								/>
							</TouchableOpacity>
						</View>
					</View>

					<TouchableOpacity
						onPress={handleRegister}
						disabled={loading}
						style={[commonStyles.button, loading && commonStyles.buttonDisabled]}
					>
						{loading ? (
							<ActivityIndicator color='white' />
						) : (
							<Text style={commonStyles.buttonText}>Register</Text>
						)}
					</TouchableOpacity>

					<TouchableOpacity
						onPress={() => navigation.navigate('Login')}
						style={commonStyles.link}
					>
						<Text style={commonStyles.linkText}>Already have an account? Login</Text>
					</TouchableOpacity>
				</View>
			</ScrollView>
		</KeyboardAvoidingView>
	);
};

const styles = StyleSheet.create({});

export default RegisterScreen;
