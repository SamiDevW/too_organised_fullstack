import { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, TextInput } from 'react-native';
import { commonStyles } from '../styles/commonStyles';

const CreateProjectModal = ({ visible, onClose, onCreate, error }) => {
	const [name, setName] = useState('');
	const [description, setDescription] = useState('');

	const handleCreate = () => {
		onCreate(name, description);
		setName('');
		setDescription('');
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
					<Text style={commonStyles.modalTitle}>New Project</Text>
					{error ? <Text style={commonStyles.error}>{error}</Text> : null}

					<Text style={commonStyles.label}>Project Name</Text>
					<TextInput
						value={name}
						onChangeText={setName}
						style={commonStyles.input}
						placeholder='Enter project name'
					/>

					<Text style={commonStyles.label}>Description</Text>
					<TextInput
						value={description}
						onChangeText={setDescription}
						style={[commonStyles.input, commonStyles.textArea]}
						placeholder='Enter description (optional)'
						multiline
						numberOfLines={3}
					/>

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
							<Text style={commonStyles.createButtonText}>Create Project</Text>
						</TouchableOpacity>
					</View>
				</View>
			</View>
		</Modal>
	);
};

export default CreateProjectModal;
