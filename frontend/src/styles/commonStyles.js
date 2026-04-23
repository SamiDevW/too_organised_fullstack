import { StyleSheet, Platform } from 'react-native';
import { COLORS, SHADOWS, SPACING } from './theme';

export const commonStyles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: COLORS.background,
	},
	centeredContainer: {
		flex: 1,
		justifyContent: 'center',
		backgroundColor: COLORS.background,
		padding: SPACING.md,
	},
	surface: {
		padding: SPACING.lg,
		borderRadius: 15,
		backgroundColor: COLORS.surface,
		...SHADOWS.medium,
	},
	title: {
		fontSize: 28,
		textAlign: 'center',
		fontWeight: 'bold',
		marginBottom: SPACING.xs,
		color: COLORS.primary,
	},
	subtitle: {
		fontSize: 16,
		textAlign: 'center',
		marginBottom: SPACING.lg,
		color: COLORS.textSecondary,
	},
	inputContainer: {
		marginBottom: SPACING.md,
	},
	label: {
		fontSize: 14,
		fontWeight: '600',
		color: COLORS.text,
		marginBottom: 5,
		marginLeft: 2,
	},
	input: {
		backgroundColor: COLORS.white,
		borderWidth: 1,
		borderColor: COLORS.border,
		borderRadius: 8,
		paddingHorizontal: 15,
		paddingVertical: 12,
		fontSize: 16,
	},
	passwordWrapper: {
		flexDirection: 'row',
		alignItems: 'center',
		borderWidth: 1,
		borderColor: COLORS.border,
		borderRadius: 8,
		backgroundColor: COLORS.white,
	},
	iconButton: {
		padding: 10,
	},
	button: {
		backgroundColor: COLORS.primary,
		paddingVertical: 15,
		borderRadius: 8,
		marginTop: 10,
		alignItems: 'center',
		justifyContent: 'center',
		...SHADOWS.button,
	},
	buttonDisabled: {
		backgroundColor: COLORS.primaryLight,
	},
	buttonText: {
		color: COLORS.white,
		fontSize: 16,
		fontWeight: 'bold',
	},
	link: {
		marginTop: SPACING.md,
		alignItems: 'center',
	},
	linkText: {
		color: COLORS.primary,
		fontSize: 14,
		fontWeight: '600',
	},
	error: {
		color: COLORS.error,
		textAlign: 'center',
		marginBottom: SPACING.md,
		fontSize: 14,
	},
	header: {
		backgroundColor: COLORS.white,
		paddingTop: Platform.OS === 'ios' ? 0 : 12,
		paddingBottom: 12,
		paddingHorizontal: 16,
		borderBottomWidth: 1,
		borderBottomColor: COLORS.lightGray,
		...SHADOWS.medium,
	},
	headerContent: {
		flexDirection: 'row',
		justifyContent: 'space-between',
		alignItems: 'center',
	},
	headerTitle: {
		fontSize: 20,
		fontWeight: 'bold',
		color: COLORS.text,
	},
	modalOverlay: {
		flex: 1,
		backgroundColor: COLORS.overlay,
		justifyContent: 'center',
		padding: SPACING.lg,
	},
	modalContent: {
		backgroundColor: COLORS.white,
		padding: SPACING.lg,
		borderRadius: 16,
		...SHADOWS.medium,
		elevation: 10,
	},
	modalTitle: {
		fontSize: 22,
		fontWeight: 'bold',
		color: COLORS.text,
		marginBottom: SPACING.md,
	},
	textArea: {
		height: 100,
		textAlignVertical: 'top',
	},
	modalActions: {
		flexDirection: 'row',
		justifyContent: 'flex-end',
		marginTop: SPACING.lg,
	},
	modalButton: {
		paddingHorizontal: 20,
		paddingVertical: 12,
		borderRadius: 8,
		marginLeft: 12,
	},
	cancelButton: {
		backgroundColor: COLORS.lightGray,
	},
	cancelButtonText: {
		color: COLORS.textSecondary,
		fontWeight: '600',
	},
	createButton: {
		backgroundColor: COLORS.primary,
	},
	createButtonText: {
		color: COLORS.white,
		fontWeight: 'bold',
	},
	fab: {
		position: 'absolute',
		right: 16,
		bottom: 24,
		backgroundColor: COLORS.primary,
		flexDirection: 'row',
		alignItems: 'center',
		paddingHorizontal: 20,
		paddingVertical: 12,
		borderRadius: 30,
		...SHADOWS.button,
		elevation: 8,
	},
	fabLabel: {
		color: COLORS.white,
		fontWeight: 'bold',
		marginLeft: 8,
	},
});
