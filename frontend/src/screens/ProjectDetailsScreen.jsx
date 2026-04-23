import { useState, useEffect, useCallback } from 'react';
import {
	View,
	StyleSheet,
	ScrollView,
	RefreshControl,
	Text,
	TouchableOpacity,
	Modal,
	TextInput,
	Platform,
	useWindowDimensions,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { taskAPI, projectAPI } from '../services/api';
import { taskSchema, memberSchema } from '../validation/schemas';
import { useAuth } from '../context/AuthContext';
import { commonStyles } from '../styles/commonStyles';
import TaskCard from '../components/TaskCard';
import CreateTaskModal from '../components/CreateTaskModal';
import InviteMemberModal from '../components/InviteMemberModal';

const ProjectDetailsScreen = ({ route, navigation }) => {
	const { projectId, projectName } = route.params;
	const { userInfo } = useAuth();
	const insets = useSafeAreaInsets();
	const { width: windowWidth } = useWindowDimensions();

	const [tasks, setTasks] = useState([]);
	const [refreshing, setRefreshing] = useState(false);

	const [taskModalVisible, setTaskModalVisible] = useState(false);
	const [taskError, setTaskError] = useState('');

	const [memberModalVisible, setMemberModalVisible] = useState(false);
	const [memberError, setMemberError] = useState('');
	const [memberSuccess, setMemberSuccess] = useState('');

	const [projectMembers, setProjectMembers] = useState([]);
	const [assignedTo, setAssignedTo] = useState(null);

	const [viewMode, setViewMode] = useState('list');

	const fetchTasks = async () => {
		try {
			const response = await taskAPI.getTasks(projectId);
			setTasks(response.data);
		} catch (err) {
			console.log('Error fetching tasks', err);
		}
	};

	const fetchMembers = async () => {
		try {
			const response = await projectAPI.getMembers(projectId);
			setProjectMembers(response.data);
		} catch (err) {
			console.log('Error fetching members', err);
		}
	};

	useEffect(() => {
		fetchTasks();
		fetchMembers();
	}, [projectId]);

	const onRefresh = async () => {
		setRefreshing(true);
		await Promise.all([fetchTasks(), fetchMembers()]);
		setRefreshing(false);
	};

	const handleCreateTask = async (title, description, assignedTo) => {
		setTaskError('');
		try {
			taskSchema.parse({ title, description });
		} catch (err) {
			setTaskError(err.errors[0].message);
			return;
		}

		try {
			await taskAPI.createTask(
				title,
				description,
				projectId,
				assignedTo,
			);
			setTaskModalVisible(false);
			fetchTasks();
		} catch (err) {
			setTaskError('Failed to create task');
			console.log('Error creating task', err);
		}
	};

	const handleAddMember = async (memberTag) => {
		setMemberError('');
		setMemberSuccess('');

		try {
			memberSchema.parse({ publicTag: memberTag });
		} catch (err) {
			setMemberError(err.errors[0].message);
			return;
		}

		try {
			await projectAPI.addMember(projectId, memberTag);
			setMemberSuccess('Member added successfully!');
			setTimeout(() => setMemberModalVisible(false), 1500);
		} catch (err) {
			setMemberError(err.response?.data?.message || 'Failed to add member');
		}
	};

	const handleUpdateStatus = async (id, currentStatus) => {
		const nextStatus = currentStatus === 'todo' ? 'in_progress' : 'done';
		if (currentStatus === 'done') return;
		try {
			await taskAPI.updateStatus(id, nextStatus);
			fetchTasks();
		} catch (err) {
			console.log('Error updating status', err);
		}
	};

	const handleDeleteTask = async (id) => {
		try {
			await taskAPI.deleteTask(id);
			fetchTasks();
		} catch (err) {
			console.log('Error deleting task', err);
		}
	};



	const getTasksByStatus = (status) => tasks.filter((t) => t.status === status);

	return (
		<View style={[commonStyles.container, { paddingTop: insets.top }]}>
			<View style={commonStyles.header}>
				<View style={commonStyles.headerContent}>
					<TouchableOpacity
						onPress={() => navigation.goBack()}
						style={styles.headerAction}
					>
						<MaterialCommunityIcons
							name='arrow-left'
							size={24}
							color='#333'
						/>
					</TouchableOpacity>
					<View style={styles.headerTitleContainer}>
						<Text
							style={commonStyles.headerTitle}
							numberOfLines={1}
						>
							{projectName}
						</Text>
					</View>
					<View style={styles.headerRightActions}>
						<TouchableOpacity
							onPress={() => setViewMode(viewMode === 'board' ? 'list' : 'board')}
							style={styles.headerAction}
						>
							<MaterialCommunityIcons
								name={viewMode === 'board' ? 'view-list' : 'view-column'}
								size={24}
								color='#6200ee'
							/>
						</TouchableOpacity>
						<TouchableOpacity
							onPress={() => setMemberModalVisible(true)}
							style={styles.headerAction}
						>
							<MaterialCommunityIcons
								name='account-plus-outline'
								size={24}
								color='#6200ee'
							/>
						</TouchableOpacity>
					</View>
				</View>
			</View>

			<ScrollView
				horizontal={viewMode === 'board'}
				pagingEnabled={viewMode === 'board'}
				showsHorizontalScrollIndicator={false}
				refreshControl={
					<RefreshControl
						refreshing={refreshing}
						onRefresh={onRefresh}
					/>
				}
				contentContainerStyle={
					viewMode === 'list' ? styles.listScrollContent : null
				}
			>
				<View
					style={viewMode === 'board' ? [styles.columnView, { width: windowWidth }] : styles.listColumn}
				>
					<View style={styles.columnHeader}>
						<Text style={styles.columnTitle}>To Do</Text>
					</View>
					{getTasksByStatus('todo').map((task) => (
						<TaskCard
							key={task.id}
							task={task}
							onDelete={() => handleDeleteTask(task.id)}
							onUpdateStatus={handleUpdateStatus}
						/>
					))}
				</View>

				<View
					style={viewMode === 'board' ? [styles.columnView, { width: windowWidth }] : styles.listColumn}
				>
					<View style={styles.columnHeader}>
						<Text style={styles.columnTitle}>In Progress</Text>
					</View>
					{getTasksByStatus('in_progress').map((task) => (
						<TaskCard
							key={task.id}
							task={task}
							onDelete={() => handleDeleteTask(task.id)}
							onUpdateStatus={handleUpdateStatus}
						/>
					))}
				</View>

				<View
					style={viewMode === 'board' ? [styles.columnView, { width: windowWidth }] : styles.listColumn}
				>
					<View style={styles.columnHeader}>
						<Text style={styles.columnTitle}>Done</Text>
					</View>
					{getTasksByStatus('done').map((task) => (
						<TaskCard
							key={task.id}
							task={task}
							onDelete={() => handleDeleteTask(task.id)}
							onUpdateStatus={handleUpdateStatus}
						/>
					))}
				</View>
			</ScrollView>

			<CreateTaskModal
				visible={taskModalVisible}
				onClose={() => setTaskModalVisible(false)}
				onCreate={handleCreateTask}
				error={taskError}
				projectMembers={projectMembers}
			/>

			<InviteMemberModal
				visible={memberModalVisible}
				onClose={() => setMemberModalVisible(false)}
				onInvite={handleAddMember}
				error={memberError}
				success={memberSuccess}
				userInfo={userInfo}
			/>

			<TouchableOpacity
				style={[commonStyles.fab, { bottom: insets.bottom + 24 }]}
				onPress={() => setTaskModalVisible(true)}
			>
				<MaterialCommunityIcons
					name='plus'
					size={24}
					color='white'
				/>
				<Text style={commonStyles.fabLabel}>Add Task</Text>
			</TouchableOpacity>
		</View>
	);
};

const styles = StyleSheet.create({
	headerTitleContainer: {
		flex: 1,
		marginHorizontal: 12,
	},
	headerRightActions: {
		flexDirection: 'row',
	},
	headerAction: {
		padding: 8,
	},
	columnView: { padding: 10 },
	listColumn: { width: '100%', padding: 10 },
	listScrollContent: { paddingBottom: 100 },
	columnHeader: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 12,
		backgroundColor: '#fff',
		padding: 12,
		borderRadius: 12,
		elevation: 1,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 1 },
		shadowOpacity: 0.05,
		shadowRadius: 2,
	},
	columnTitle: { fontSize: 18, fontWeight: 'bold', color: '#6200ee' },
});

export default ProjectDetailsScreen;
