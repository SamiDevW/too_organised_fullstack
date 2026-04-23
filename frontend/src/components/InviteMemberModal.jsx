import { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, TextInput, StyleSheet } from 'react-native';
import { commonStyles } from '../styles/commonStyles';

const InviteMemberModal = ({ visible, onClose, onInvite, error, success, userInfo }) => {
	const [memberTag, setMemberTag] = useState('');

	const handleInvite = () => {
		onInvite(memberTag);
		setMemberTag('');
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
					<Text style={commonStyles.modalTitle}>Invite Member</Text>
					<Text style={styles.modalSubtitle}>
						Share your public tag so others can add you:{' '}
						<Text style={{ fontWeight: 'bold', color: '#6200ee' }}>
							{userInfo?.public_tag}
						</Text>
					</Text>
					<Text style={styles.modalSubtitle}>
						Or enter the public tag of the person you want to invite:
					</Text>
					{error ? (
						<Text style={commonStyles.error}>{error}</Text>
					) : null}
					{success ? (
						<Text style={styles.successText}>{success}</Text>
					) : null}

					<Text style={commonStyles.label}>User Tag</Text>
					<TextInput
						value={memberTag}
						onChangeText={setMemberTag}
						style={commonStyles.input}
						placeholder='sami#1234'
					/>

					<View style={commonStyles.modalActions}>
						<TouchableOpacity
							onPress={onClose}
							style={[commonStyles.modalButton, commonStyles.cancelButton]}
						>
							<Text style={commonStyles.cancelButtonText}>Close</Text>
						</TouchableOpacity>
						<TouchableOpacity
							onPress={handleInvite}
							style={[commonStyles.modalButton, commonStyles.createButton]}
						>
							<Text style={commonStyles.createButtonText}>Add to Project</Text>
						</TouchableOpacity>
					</View>
				</View>
			</View>
		</Modal>
	);
};

const styles = StyleSheet.create({
	modalSubtitle: { fontSize: 14, marginBottom: 12, color: '#666' },
	successText: { color: '#4caf50', fontSize: 14, marginBottom: 16 },
});

export default InviteMemberModal;
