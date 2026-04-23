import { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, TextInput, ScrollView, StyleSheet } from 'react-native';
import { commonStyles } from '../styles/commonStyles';

const CreateTaskModal = ({ visible, onClose, onCreate, error, projectMembers }) => {
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const [assignedTo, setAssignedTo] = useState(null);

	const handleCreate = () => {
		onCreate(title, description, assignedTo);
		setTitle('');
		setDescription('');
		setAssignedTo(null);
	};

	return (
		<Modal
			visible={visible}
			transparent
			animationType='fade'
			onRequestClose={onClose}
		>
			<View style={commonStyles.modalOverlay}>
				<View style={commonStyles.modalContent}>
					<Text style={commonStyles.modalTitle}>New Task</Text>
					{error ? <Text style={commonStyles.error}>{error}</Text> : null}

					<Text style={commonStyles.label}>Title</Text>
					<TextInput
						value={title}
						onChangeText={setTitle}
						style={commonStyles.input}
						placeholder='Task title'
					/>

					<Text style={commonStyles.label}>Description</Text>
					<TextInput
						value={description}
						onChangeText={setDescription}
						style={[commonStyles.input, commonStyles.textArea]}
						placeholder='Task description'
						multiline
						numberOfLines={3}
					/>

					<Text style={styles.modalSubheading}>Assign to (Optional)</Text>
					<ScrollView
						horizontal
						showsHorizontalScrollIndicator={false}
						style={styles.memberSelector}
					>
						<TouchableOpacity
							onPress={() => setAssignedTo(null)}
							style={[
								styles.memberChip,
								assignedTo === null && styles.selectedChip,
							]}
						>
							<Text
								style={[
									styles.chipText,
									assignedTo === null && styles.selectedChipText,
								]}
							>
								No one
							</Text>
						</TouchableOpacity>
						{projectMembers.map((member) => (
							<TouchableOpacity
								key={member.id}
								onPress={() => setAssignedTo(member.id)}
								style={[
									styles.memberChip,
									assignedTo === member.id && styles.selectedChip,
								]}
							>
								<View style={styles.chipAvatar}>
									<Text style={styles.chipAvatarText}>
										{member.username.substring(0, 2).toUpperCase()}
									</Text>
								</View>
								<Text
									style={[
										styles.chipText,
										assignedTo === member.id && styles.selectedChipText,
									]}
								>
									{member.username}
								</Text>
							</TouchableOpacity>
						))}
					</ScrollView>

					<View style={commonStyles.modalActions}>
						<TouchableOpacity
							onPress={onClose}
							style={[commonStyles.modalButton, commonStyles.cancelButton]}
						>
							<Text style={commonStyles.cancelButtonText}>Cancel</Text>
						</TouchableOpacity>
						<TouchableOpacity
							onPress={handleCreate}
							style={[commonStyles.modalButton, commonStyles.createButton]}
						>
							<Text style={commonStyles.createButtonText}>Create Task</Text>
						</TouchableOpacity>
					</View>
				</View>
			</View>
		</Modal>
	);
};

const styles = StyleSheet.create({
	modalSubheading: {
		fontSize: 14,
		fontWeight: 'bold',
		color: '#6200ee',
		marginTop: 20,
		marginBottom: 10,
	},
	memberSelector: {
		flexDirection: 'row',
		marginBottom: 16,
	},
	memberChip: {
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 12,
		paddingVertical: 8,
		borderRadius: 20,
		borderWidth: 1,
		borderColor: '#ddd',
		marginRight: 8,
		backgroundColor: 'white',
	},
	selectedChip: {
		backgroundColor: '#6200ee',
		borderColor: '#6200ee',
	},
	chipAvatar: {
		width: 20,
		height: 20,
		borderRadius: 10,
		backgroundColor: '#eee',
		justifyContent: 'center',
		alignItems: 'center',
		marginRight: 6,
	},
	chipAvatarText: {
		fontSize: 9,
		fontWeight: 'bold',
		color: '#6200ee',
	},
	chipText: {
		fontSize: 12,
		color: '#666',
	},
	selectedChipText: {
		color: 'white',
		fontWeight: 'bold',
	},
});

export default CreateTaskModal;
