import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const ProjectCard = ({ project, onPress, onDelete }) => {
	return (
		<TouchableOpacity
			style={styles.card}
			onPress={onPress}
		>
			<View style={styles.cardContent}>
				<View style={styles.cardIcon}>
					<MaterialCommunityIcons
						name='folder'
						size={24}
						color='white'
					/>
				</View>
				<View style={styles.cardTextContent}>
					<Text style={styles.cardTitle}>{project.name}</Text>
					<Text
						style={styles.cardSubtitle}
						numberOfLines={1}
					>
						{project.description || 'No description'}
					</Text>
				</View>
				<View style={styles.cardActions}>
					{project.role === 'admin' && (
						<TouchableOpacity
							onPress={onDelete}
							style={styles.deleteButton}
						>
							<MaterialCommunityIcons
								name='delete-outline'
								size={22}
								color='#b00020'
							/>
						</TouchableOpacity>
					)}
					<MaterialCommunityIcons
						name='chevron-right'
						size={24}
						color='#ccc'
					/>
				</View>
			</View>
		</TouchableOpacity>
	);
};

const styles = StyleSheet.create({
	card: {
		marginBottom: 12,
		borderRadius: 12,
		backgroundColor: 'white',
		shadowColor: '#000',
		shadowOffset: { width: 0, height: 2 },
		shadowOpacity: 0.05,
		shadowRadius: 5,
		elevation: 2,
		overflow: 'hidden',
	},
	cardContent: {
		flexDirection: 'row',
		alignItems: 'center',
		padding: 16,
	},
	cardIcon: {
		width: 45,
		height: 45,
		borderRadius: 22.5,
		backgroundColor: '#6200ee',
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 16,
	},
	cardTextContent: {
		flex: 1,
	},
	cardTitle: {
		fontSize: 16,
		fontWeight: 'bold',
		color: '#333',
	},
	cardSubtitle: {
		fontSize: 14,
		color: '#666',
		marginTop: 2,
	},
	cardActions: {
		flexDirection: 'row',
		alignItems: 'center',
	},
	deleteButton: {
		padding: 8,
		marginRight: 4,
	},
});

export default ProjectCard;
