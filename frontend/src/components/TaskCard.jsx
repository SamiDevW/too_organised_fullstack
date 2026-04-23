import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const TaskCard = ({ task, onDelete, onUpdateStatus }) => {
	return (
		<View style={styles.card}>
			<View style={styles.cardContent}>
				<View style={styles.cardHeader}>
					<Text style={styles.cardTitle}>{task.title}</Text>
					<TouchableOpacity
						onPress={onDelete}
						style={styles.deleteIconButton}
					>
						<MaterialCommunityIcons
							name='delete-outline'
							size={20}
							color='#b00020'
						/>
					</TouchableOpacity>
				</View>
				<Text style={styles.cardDesc}>{task.description}</Text>

				{task.assignee_username && (
					<View style={styles.assigneeContainer}>
						<View style={styles.assigneeAvatar}>
							<Text style={styles.assigneeAvatarText}>
								{task.assignee_username.substring(0, 2).toUpperCase()}
							</Text>
						</View>
						<Text style={styles.assigneeText}>
							Assigned to: {task.assignee_username}
						</Text>
					</View>
				)}

				{task.status !== 'done' && (
					<TouchableOpacity
						onPress={() => onUpdateStatus(task.id, task.status)}
						style={styles.statusButton}
					>
						<Text style={styles.statusButtonText}>
							{task.status === 'todo' ? 'Start Task' : 'Finish Task'}
						</Text>
						<MaterialCommunityIcons
							name={task.status === 'todo' ? 'play-circle' : 'check-circle'}
							size={18}
							color='white'
							style={{ marginLeft: 6 }}
						/>
					</TouchableOpacity>
				)}
			</View>
		</View>
	);
};

const styles = StyleSheet.create({
	card: {
		marginBottom: 15,
		backgroundColor: 'white',
		borderRadius: 12,
		elevation: 2,
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.05,
		shadowRadius: 4,
		overflow: 'hidden',
	},
	cardContent: {
		padding: 16,
	},
	cardHeader: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'flex-start',
	},
	cardTitle: {
		flex: 1,
		fontSize: 16,
		fontWeight: 'bold',
		color: '#333',
		marginBottom: 4,
	},
	deleteIconButton: {
		padding: 4,
	},
	cardDesc: {
		fontSize: 14,
		color: '#666',
		marginBottom: 12,
		lineHeight: 20,
	},
	assigneeContainer: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 12,
		backgroundColor: '#f8f9fa',
		padding: 8,
		borderRadius: 8,
	},
	assigneeAvatar: {
		width: 24,
		height: 24,
		borderRadius: 12,
		backgroundColor: '#6200ee',
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 8,
	},
	assigneeAvatarText: {
		color: 'white',
		fontSize: 10,
		fontWeight: 'bold',
	},
	assigneeText: {
		fontSize: 12,
		color: '#666',
	},
	statusButton: {
		backgroundColor: '#6200ee',
		flexDirection: 'row',
		alignItems: 'center',
		justifyContent: 'center',
		paddingVertical: 10,
		borderRadius: 8,
	},
	statusButtonText: {
		color: 'white',
		fontWeight: 'bold',
		fontSize: 14,
	},
});

export default TaskCard;
