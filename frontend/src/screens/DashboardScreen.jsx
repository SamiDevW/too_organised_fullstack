import { useState, useEffect, useCallback } from 'react';
import {
	View,
	StyleSheet,
	ScrollView,
	RefreshControl,
	Alert,
	Text,
	TouchableOpacity,
	Modal,
	TextInput,
	Platform,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAuth } from '../context/AuthContext';
import { projectAPI } from '../services/api';
import { projectSchema } from '../validation/schemas';
import { commonStyles } from '../styles/commonStyles';
import ProjectCard from '../components/ProjectCard';
import CreateProjectModal from '../components/CreateProjectModal';

const DashboardScreen = ({ navigation }) => {
	const [projects, setProjects] = useState([]);
	const [refreshing, setRefreshing] = useState(false);
	const [modalVisible, setModalVisible] = useState(false);
	const [error, setError] = useState('');
	const { logout, userInfo } = useAuth();
	const insets = useSafeAreaInsets();

	const fetchProjects = async () => {
		try {
			const response = await projectAPI.getProjects();
			setProjects(response.data);
		} catch (err) {
			console.log('Error fetching projects', err);
		}
	};

	useEffect(() => {
		fetchProjects();
	}, []);

	const onRefresh = async () => {
		setRefreshing(true);
		await fetchProjects();
		setRefreshing(false);
	};
	const handleCreateProject = async (name, description) => {
		setError('');

		try {
			projectSchema.parse({ name, description });
		} catch (err) {
			setError(err.errors[0].message);
			return;
		}

		try {
			await projectAPI.createProject(name, description);
			setModalVisible(false);
			fetchProjects();
		} catch (err) {
			console.log('Error creating project', err);
			setError('Failed to create project');
		}
	};

	const handleDeleteProject = (projectId) => {
		Alert.alert(
			'Delete Project',
			'Are you sure you want to delete this project? This action cannot be undone.',
			[
				{ text: 'Cancel', style: 'cancel' },
				{
					text: 'Delete',
					style: 'destructive',
					onPress: async () => {
						try {
							await projectAPI.deleteProject(projectId);
							fetchProjects();
						} catch (err) {
							console.log('Error deleting project', err);
							Alert.alert(
								'Error',
								'Failed to delete project. You may not have permission.',
							);
						}
					},
				},
			],
		);
	};

	return (
		<View style={[commonStyles.container, { paddingTop: insets.top }]}>
			<View style={commonStyles.header}>
				<View style={commonStyles.headerContent}>
					<View>
						<Text style={commonStyles.headerTitle}>My Projects</Text>
						<Text style={styles.headerSubtitle}>
							Tag: {userInfo?.public_tag || '...'}
						</Text>
					</View>
					<TouchableOpacity
						onPress={logout}
						style={styles.logoutButton}
					>
						<MaterialCommunityIcons
							name='logout'
							size={24}
							color='#6200ee'
						/>
					</TouchableOpacity>
				</View>
			</View>

			<ScrollView
				contentContainerStyle={styles.scrollContent}
				refreshControl={
					<RefreshControl
						refreshing={refreshing}
						onRefresh={onRefresh}
						colors={['#6200ee']}
					/>
				}
			>
				<Text style={styles.welcomeText}>
					Welcome back, {userInfo?.username}
				</Text>
				<View style={styles.chipContainer}>
					<Text style={styles.chipLabel}>Your Tag:</Text>
					<Text style={styles.chipValue}>{userInfo?.public_tag}</Text>
				</View>

				{projects.length === 0 ? (
					<View style={styles.emptyState}>
						<View style={styles.emptyIconContainer}>
							<MaterialCommunityIcons
								name='folder-outline'
								size={50}
								color='#666'
							/>
						</View>
						<Text style={styles.emptyTitle}>No projects yet</Text>
						<Text style={styles.emptySubtitle}>
							Create a project to start collaborating
						</Text>
					</View>
				) : (
					projects.map((project) => (
						<ProjectCard
							key={project.id}
							project={project}
							onPress={() =>
								navigation.navigate('ProjectDetails', {
									projectId: project.id,
									projectName: project.name,
								})
							}
							onDelete={() => handleDeleteProject(project.id)}
						/>
					))
				)}
			</ScrollView>

			<CreateProjectModal
				visible={modalVisible}
				onClose={() => setModalVisible(false)}
				onCreate={handleCreateProject}
				error={error}
			/>

			<TouchableOpacity
				style={[commonStyles.fab, { bottom: insets.bottom + 24 }]}
				onPress={() => setModalVisible(true)}
			>
				<MaterialCommunityIcons
					name='plus'
					size={24}
					color='white'
				/>
				<Text style={commonStyles.fabLabel}>New Project</Text>
			</TouchableOpacity>
		</View>
	);
};

const styles = StyleSheet.create({
	headerSubtitle: {
		fontSize: 12,
		color: '#666',
	},
	logoutButton: {
		padding: 8,
	},
	scrollContent: {
		padding: 16,
		paddingBottom: 100,
	},
	welcomeText: {
		fontSize: 16,
		marginBottom: 8,
		color: '#666',
	},
	chipContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		backgroundColor: '#eee',
		paddingHorizontal: 12,
		paddingVertical: 6,
		borderRadius: 20,
		alignSelf: 'flex-start',
		marginBottom: 20,
	},
	chipLabel: {
		fontSize: 12,
		marginRight: 8,
		color: '#666',
	},
	chipValue: {
		fontSize: 12,
		color: '#6200ee',
		fontWeight: 'bold',
	},
	cardActions: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	emptyState: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		marginTop: 80,
	},
	emptyIconContainer: {
		width: 100,
		height: 100,
		borderRadius: 50,
		backgroundColor: '#eee',
		justifyContent: 'center',
		alignItems: 'center',
		marginBottom: 16,
	},
	emptyTitle: {
		fontSize: 18,
		fontWeight: 'bold',
		color: '#333',
	},
	emptySubtitle: {
		fontSize: 14,
		color: '#666',
		textAlign: 'center',
		marginTop: 8,
	},
});

export default DashboardScreen;
