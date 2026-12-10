import React, { useMemo, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Modal,
} from 'react-native';
import { theme } from '../../theme';
import {
  SectionHeader,
  Button,
  CategoryBadge,
  Card,
} from '../../components';
import { useFinance } from '../../context/FinanceContext';
import { useNavigation, NavigationProp, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';
import { formatCurrency, formatDateTime, formatRelativeDate } from '../../utils/formatters';
import { Category } from '../../types';

type ExpenseDetailNavigationProp = NavigationProp<RootStackParamList, 'ExpenseDetail'>;
type ExpenseDetailRouteProp = RouteProp<RootStackParamList, 'ExpenseDetail'>;

const categoryLabels: Record<Category, string> = {
  food: 'Alimentação',
  transport: 'Transporte',
  shopping: 'Compras',
  entertainment: 'Entretenimento',
  health: 'Saúde',
  education: 'Educação',
  other: 'Outros',
  salary: 'Salário',
  freelance: 'Freelance',
  investments: 'Investimentos',
  gifts: 'Presentes',
  refunds: 'Reembolsos',
};

const categoryIcons: Record<Category, string> = {
  food: '🍽️',
  transport: '🚌',
  shopping: '🛍️',
  entertainment: '🎮',
  health: '🏥',
  education: '📚',
  other: '📦',
  salary: '💼',
  freelance: '💻',
  investments: '📈',
  gifts: '🎁',
  refunds: '↩️',
};

export const ExpenseDetailScreen: React.FC = () => {
  const navigation = useNavigation<ExpenseDetailNavigationProp>();
  const route = useRoute<ExpenseDetailRouteProp>();
  const { expenseId } = route.params;
  const { getTransaction, deleteTransaction } = useFinance();

  const transaction = useMemo(() => expenseId ? getTransaction(expenseId) : null, [expenseId, getTransaction]);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  if (!transaction) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>Despesa não encontrada</Text>
          <Text style={styles.emptyMessage}>Esta transação já não existe.</Text>
          <Button
            title="Voltar"
            variant="primary"
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          />
        </View>
      </SafeAreaView>
    );
  }

  const isIncome = transaction.type === 'income';
  const amountColor = isIncome ? theme.colors.green : theme.colors.coral;
  const amountPrefix = isIncome ? '+' : '-';
  const categoryIcon = categoryIcons[transaction.category] || '📦';
  const categoryLabel = categoryLabels[transaction.category] || transaction.category;

  const handleEdit = () => {
    navigation.navigate('AddEditExpense', { expenseId: transaction.id });
  };

  const handleDelete = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDelete = () => {
    deleteTransaction(transaction.id);
    setShowDeleteConfirm(false);
    navigation.goBack();
  };

  const cancelDelete = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => navigation.canGoBack() && navigation.goBack()}
          style={styles.backButton}
          activeOpacity={0.8}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Detalhes</Text>
        <TouchableOpacity
          onPress={handleEdit}
          style={styles.editButton}
          activeOpacity={0.8}
        >
          <Text style={styles.editText}>Editar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.mainCard}>
          <View style={styles.amountRow}>
            <View style={styles.categoryCircle}>
              <Text style={{ fontSize: 28 }}>{categoryIcon}</Text>
            </View>
            <View style={styles.amountInfo}>
              <Text style={styles.transactionName}>{transaction.name}</Text>
              <View style={styles.categoryRow}>
                <CategoryBadge
                  category={transaction.category}
                  type={transaction.type}
                  size="sm"
                  variant="subtle"
                  showLabel
                />
                <Text style={styles.transactionType}>
                  {isIncome ? 'Receita' : 'Despesa'}
                </Text>
              </View>
            </View>
            <Text
              style={[
                styles.amount,
                { color: amountColor },
              ]}
            >
              {amountPrefix}{formatCurrency(transaction.amount)}
            </Text>
          </View>
        </View>

        <View style={styles.section}>
          <SectionHeader title="Informações" />
          <Card style={styles.infoCard}>
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Data</Text>
                <Text style={styles.infoValue}>
                  {formatDateTime(transaction.date)}
                </Text>
                <Text style={styles.infoRelative}>
                  {formatRelativeDate(transaction.date)}
                </Text>
              </View>
              <View style={styles.infoDivider} />
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Categoria</Text>
                <Text style={styles.infoValue}>{categoryLabel}</Text>
              </View>
            </View>

            {transaction.notes && (
              <>
                <View style={styles.infoDividerFull} />
                <View style={styles.infoItemFull}>
                  <Text style={styles.infoLabel}>Notas</Text>
                  <Text style={styles.infoValueNotes}>{transaction.notes}</Text>
                </View>
              </>
            )}

            <View style={styles.infoDividerFull} />
            <View style={styles.infoRow}>
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Criado em</Text>
                <Text style={styles.infoValue}>
                  {formatDateTime(transaction.createdAt)}
                </Text>
              </View>
              <View style={styles.infoDivider} />
              <View style={styles.infoItem}>
                <Text style={styles.infoLabel}>Atualizado em</Text>
                <Text style={styles.infoValue}>
                  {formatDateTime(transaction.updatedAt)}
                </Text>
              </View>
            </View>
          </Card>
        </View>

        <View style={styles.actionsSection}>
          <Button
            title="Editar"
            variant="secondary"
            fullWidth
            onPress={handleEdit}
            leftIcon={<Text style={{ fontSize: 18 }}>✏️</Text>}
          />
          <Button
            title="Eliminar"
            variant="danger"
            fullWidth
            onPress={handleDelete}
            leftIcon={<Text style={{ fontSize: 18 }}>🗑️</Text>}
          />
        </View>
      </ScrollView>

      <Modal
        visible={showDeleteConfirm}
        transparent
        animationType="fade"
        onRequestClose={cancelDelete}
      >
        <TouchableOpacity
          onPress={cancelDelete}
          style={styles.modalOverlay}
          activeOpacity={1}
        >
          <View style={styles.modalContainer}>
            <View style={styles.modalIcon}>
              <Text style={styles.modalIconText}>⚠️</Text>
            </View>
            <Text style={styles.modalTitle}>Eliminar transação?</Text>
            <Text style={styles.modalMessage}>
              Tem a certeza que pretende eliminar <Text style={styles.modalHighlight}>&quot;{transaction.name}&quot;</Text>?
              Esta ação não pode ser desfeita.
            </Text>
            <View style={styles.modalActions}>
              <Button
                title="Cancelar"
                variant="ghost"
                onPress={cancelDelete}
                style={styles.modalButton}
              />
              <Button
                title="Eliminar"
                variant="danger"
                onPress={confirmDelete}
                style={styles.modalButton}
              />
            </View>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  emptyTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.textPrimary,
    textAlign: 'center',
    marginBottom: theme.spacing.sm,
  },
  emptyMessage: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: theme.spacing.radius.full,
    backgroundColor: theme.colors.backgroundSecondary,
    borderWidth: theme.spacing.borderWidth.hairline,
    borderColor: theme.colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backText: {
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.bold,
    fontWeight: theme.typography.fontWeight.bold,
    color: theme.colors.textPrimary,
    lineHeight: theme.typography.fontSize.xl,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.screenPaddingHorizontal,
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.md,
    borderBottomWidth: theme.spacing.borderWidth.hairline,
    borderBottomColor: theme.colors.border,
  },
  headerTitle: {
    flex: 1,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  editButton: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  editText: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.green,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.screenPaddingHorizontal,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxxl,
    gap: theme.spacing.sectionGap,
  },
  mainCard: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.spacing.radius.xl,
    padding: theme.spacing.cardPaddingLarge,
    borderWidth: theme.spacing.borderWidth.hairline,
    borderColor: theme.colors.border,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
  },
  categoryCircle: {
    width: 56,
    height: 56,
    borderRadius: theme.spacing.radius.md,
    backgroundColor: theme.colors.backgroundSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  amountInfo: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  transactionName: {
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.textPrimary,
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  transactionType: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  amount: {
    fontSize: theme.typography.fontSize.xxxl,
    fontFamily: theme.typography.fontFamily.bold,
    fontWeight: theme.typography.fontWeight.bold,
    letterSpacing: -1,
  },
  section: {
    gap: theme.spacing.sm,
  },
  infoCard: {
    padding: 0,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.cardPadding,
    paddingVertical: theme.spacing.md,
  },
  infoDivider: {
    width: theme.spacing.borderWidth.hairline,
    height: 40,
    backgroundColor: theme.colors.borderLight,
    marginHorizontal: theme.spacing.lg,
  },
  infoDividerFull: {
    height: theme.spacing.borderWidth.hairline,
    backgroundColor: theme.colors.borderLight,
    marginHorizontal: theme.spacing.cardPadding,
  },
  infoItem: {
    flex: 1,
    gap: theme.spacing.xs,
  },
  infoItemFull: {
    paddingHorizontal: theme.spacing.cardPadding,
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.xs,
  },
  infoLabel: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textTertiary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  infoValue: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textPrimary,
  },
  infoRelative: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textTertiary,
  },
  infoValueNotes: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textSecondary,
    lineHeight: theme.typography.fontSize.md * theme.typography.lineHeight.normal,
  },
  actionsSection: {
    gap: theme.spacing.md,
    paddingTop: theme.spacing.md,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: theme.colors.overlayModal,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.screenPaddingHorizontal,
  },
  modalContainer: {
    backgroundColor: theme.colors.cardElevated,
    borderRadius: theme.spacing.radius.xl,
    padding: theme.spacing.xl,
    gap: theme.spacing.lg,
    borderWidth: theme.spacing.borderWidth.hairline,
    borderColor: theme.colors.border,
    width: '100%',
    maxWidth: 320,
  },
  modalIcon: {
    alignItems: 'center',
  },
  modalIconText: {
    fontSize: 40,
  },
  modalTitle: {
    fontSize: theme.typography.fontSize.xl,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  modalMessage: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.textSecondary,
    textAlign: 'center',
    lineHeight: theme.typography.fontSize.md * theme.typography.lineHeight.normal,
  },
  modalHighlight: {
    fontWeight: '600',
    color: theme.colors.textPrimary,
  },
  modalActions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
    marginTop: theme.spacing.sm,
  },
  modalButton: {
    flex: 1,
  },
});