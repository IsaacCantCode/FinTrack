import React, { useState, useEffect, useCallback, useMemo } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Keyboard,
} from 'react-native';
import { theme } from '../../theme';
import {
  SectionHeader,
  Input,
  Button,
} from '../../components';
import { useFinance } from '../../context/FinanceContext';
import { useNavigation, NavigationProp, useRoute, RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../../navigation/types';
import { validateForm, validateName, validateAmount, validateCategory, validateDate } from '../../utils/validation';
import { Category } from '../../types';

type AddEditExpenseNavigationProp = NavigationProp<RootStackParamList, 'AddEditExpense'>;
type AddEditExpenseRouteProp = RouteProp<RootStackParamList, 'AddEditExpense'>;

const expenseCategories: Category[] = ['food', 'transport', 'shopping', 'entertainment', 'health', 'education', 'other'];
const incomeCategories: Category[] = ['salary', 'freelance', 'investments', 'gifts', 'refunds'];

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

interface FormData {
  name: string;
  amount: string;
  category: Category;
  type: 'expense' | 'income';
  date: Date;
  notes: string;
}

interface FormErrors {
  name?: string;
  amount?: string;
  category?: string;
  date?: string;
}

const createInitialFormData = (existingTransaction: any): FormData => {
  if (existingTransaction) {
    return {
      name: existingTransaction.name,
      amount: existingTransaction.amount.toString(),
      category: existingTransaction.category,
      type: existingTransaction.type,
      date: new Date(existingTransaction.date),
      notes: existingTransaction.notes || '',
    };
  }
  return {
    name: '',
    amount: '',
    category: 'food',
    type: 'expense',
    date: new Date(),
    notes: '',
  };
};

export const AddEditExpenseScreen: React.FC = () => {
  const navigation = useNavigation<AddEditExpenseNavigationProp>();
  const route = useRoute<AddEditExpenseRouteProp>();
  const expenseId = route.params?.expenseId;
  const { addTransaction, updateTransaction, getTransaction, deleteTransaction } = useFinance();

  const isEditing = !!expenseId;
  const existingTransaction = expenseId ? getTransaction(expenseId) : null;

  const [formData, setFormData] = useState<FormData>(() => createInitialFormData(existingTransaction));
  const initializedRef = React.useRef<string | undefined>(expenseId);

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (existingTransaction && initializedRef.current !== expenseId) {
      initializedRef.current = expenseId;
      setFormData(createInitialFormData(existingTransaction));
      setErrors({});
      setTouched({});
    } else if (!existingTransaction && initializedRef.current !== undefined) {
      initializedRef.current = undefined;
      setFormData(createInitialFormData(null));
      setErrors({});
      setTouched({});
    }
  }, [expenseId, existingTransaction]);

  const handleFieldChange = useCallback(<K extends keyof FormData>(field: K, value: FormData[K]) => {
    setFormData(prev => ({ ...prev, [field]: value }));

    if (touched[field]) {
      let error: string | undefined;
      switch (field) {
        case 'name':
          error = validateName(value as string);
          break;
        case 'amount':
          error = validateAmount(value as string);
          break;
        case 'category':
          error = validateCategory(value as string);
          break;
        case 'date':
          error = validateDate(value as Date);
          break;
      }
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  }, [touched]);

  const handleBlur = useCallback((field: keyof FormData) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    let error: string | undefined;
    switch (field) {
      case 'name':
        error = validateName(formData.name);
        break;
      case 'amount':
        error = validateAmount(formData.amount);
        break;
      case 'category':
        error = validateCategory(formData.category);
        break;
      case 'date':
        error = validateDate(formData.date);
        break;
    }
    setErrors(prev => ({ ...prev, [field]: error }));
  }, [formData]);

  const handleSubmit = useCallback(async () => {
    const validationErrors = validateForm({
      name: formData.name,
      amount: formData.amount,
      category: formData.category,
      date: formData.date,
    });

    const allTouched = { name: true, amount: true, category: true, date: true };
    setTouched(allTouched);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    const transactionData = {
      name: formData.name.trim(),
      amount: parseFloat(formData.amount.replace(',', '.')),
      type: formData.type,
      category: formData.category,
      date: formData.date,
      notes: formData.notes.trim() || undefined,
    };

    if (isEditing && expenseId) {
      updateTransaction(expenseId, transactionData);
    } else {
      addTransaction(transactionData);
    }

    setIsSubmitting(false);
    navigation.goBack();
  }, [formData, isEditing, expenseId, addTransaction, updateTransaction, navigation]);

  const handleDelete = useCallback(() => {
    if (expenseId) {
      deleteTransaction(expenseId);
      navigation.goBack();
    }
  }, [expenseId, deleteTransaction, navigation]);

  const handleCategorySelect = useCallback((category: Category) => {
    handleFieldChange('category', category);
  }, [handleFieldChange]);

  const handleTypeSelect = useCallback((type: 'expense' | 'income') => {
    handleFieldChange('type', type);
    const newCategory = type === 'expense' ? 'food' : 'salary';
    handleFieldChange('category', newCategory);
  }, [handleFieldChange]);

  const currentCategories = useMemo(() =>
    formData.type === 'expense' ? expenseCategories : incomeCategories,
  [formData.type]);

  if (!currentCategories.includes(formData.category)) {
    handleFieldChange('category', currentCategories[0]);
  }

  const formatDateForInput = (date: Date) => {
    return date.toISOString().split('T')[0];
  };

  const handleDateChange = useCallback((dateString: string) => {
    const newDate = new Date(dateString + 'T00:00:00');
    handleFieldChange('date', newDate);
  }, [handleFieldChange]);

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
        <Text style={styles.headerTitle}>{isEditing ? 'Editar Despesa' : 'Nova Despesa'}</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.formSection}>
          <SectionHeader title="Detalhes" />

          <View style={styles.typeSelector}>
            <TouchableOpacity
              onPress={() => handleTypeSelect('expense')}
              style={[
                styles.typeButton,
                formData.type === 'expense' && styles.typeButtonActive,
              ]}
              activeOpacity={0.9}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  formData.type === 'expense' && styles.typeButtonTextActive,
                ]}
              >
                Despesa
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => handleTypeSelect('income')}
              style={[
                styles.typeButton,
                formData.type === 'income' && styles.typeButtonActive,
              ]}
              activeOpacity={0.9}
            >
              <Text
                style={[
                  styles.typeButtonText,
                  formData.type === 'income' && styles.typeButtonTextActive,
                ]}
              >
                Receita
              </Text>
            </TouchableOpacity>
          </View>

          <Input
            label="Nome"
            placeholder="Ex: Supermercado, Salário, Uber..."
            value={formData.name}
            onChangeText={text => handleFieldChange('name', text)}
            onBlur={() => handleBlur('name')}
            error={touched.name ? errors.name : undefined}
            autoCapitalize="words"
            autoCorrect={false}
          />

          <View style={styles.amountRow}>
            <Input
              label="Valor (€)"
              placeholder="0,00"
              value={formData.amount}
              onChangeText={text => handleFieldChange('amount', text)}
              onBlur={() => handleBlur('amount')}
              error={touched.amount ? errors.amount : undefined}
              keyboardType="decimal-pad"
              autoCorrect={false}
              style={styles.amountInput}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Categoria</Text>
            {(touched.category || errors.category) && errors.category && (
              <Text style={styles.fieldError}>{errors.category}</Text>
            )}
            <View style={styles.categoryGrid}>
              {currentCategories.map(cat => (
                <TouchableOpacity
                  key={cat}
                  onPress={() => handleCategorySelect(cat)}
                  activeOpacity={0.85}
                  style={[
                    styles.categoryOption,
                    formData.category === cat && styles.categoryOptionSelected,
                  ]}
                >
                  <Text style={styles.categoryOptionIcon}>{categoryIcons[cat]}</Text>
                  <Text
                    style={[
                      styles.categoryOptionLabel,
                      formData.category === cat && styles.categoryOptionLabelSelected,
                    ]}
                  >
                    {categoryLabels[cat]}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <Input
            label="Data"
            placeholder="Selecionar data"
            value={formatDateForInput(formData.date)}
            onChangeText={handleDateChange}
            onBlur={() => handleBlur('date')}
            error={touched.date ? errors.date : undefined}
            editable={false}
            rightIcon={<Text style={styles.calendarIcon}>📅</Text>}
            style={styles.dateInput}
          />

          <Input
            label="Notas (opcional)"
            placeholder="Adicionar notas..."
            value={formData.notes}
            onChangeText={text => handleFieldChange('notes', text)}
            autoCapitalize="sentences"
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.actionsSection}>
          <Button
            title={isEditing ? 'Guardar Alterações' : 'Adicionar Despesa'}
            variant="primary"
            fullWidth
            loading={isSubmitting}
            onPress={handleSubmit}
            disabled={isSubmitting}
          />

          {isEditing && (
            <Button
              title="Eliminar"
              variant="danger"
              fullWidth
              onPress={handleDelete}
            />
          )}

          <TouchableOpacity
            onPress={() => navigation.canGoBack() && navigation.goBack()}
            style={styles.cancelButton}
            activeOpacity={0.85}
          >
            <Text style={styles.cancelText}>Cancelar</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      <TouchableOpacity
        onPress={() => Keyboard.dismiss()}
        style={styles.keyboardDismiss}
        activeOpacity={1}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  keyboardDismiss: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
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
  headerTitle: {
    flex: 1,
    fontSize: theme.typography.fontSize.lg,
    fontFamily: theme.typography.fontFamily.semibold,
    fontWeight: theme.typography.fontWeight.semibold,
    color: theme.colors.textPrimary,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
  },
  scrollContent: {
    paddingHorizontal: theme.spacing.screenPaddingHorizontal,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.xxxl,
    gap: theme.spacing.sectionGap,
  },
  formSection: {
    gap: theme.spacing.lg,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  typeButton: {
    flex: 1,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.spacing.radius.md,
    backgroundColor: theme.colors.backgroundSecondary,
    borderWidth: theme.spacing.borderWidth.hairline,
    borderColor: theme.colors.border,
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: theme.colors.coralLight,
    borderColor: theme.colors.coral,
  },
  typeButtonText: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textSecondary,
  },
  typeButtonTextActive: {
    color: theme.colors.coral,
  },
  amountRow: {
    gap: theme.spacing.sm,
  },
  amountInput: {
    flex: 1,
  },
  fieldGroup: {
    gap: theme.spacing.xs,
  },
  fieldLabel: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textSecondary,
  },
  fieldError: {
    fontSize: theme.typography.fontSize.xs,
    fontFamily: theme.typography.fontFamily.regular,
    fontWeight: theme.typography.fontWeight.regular,
    color: theme.colors.error,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  categoryOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.spacing.radius.md,
    backgroundColor: theme.colors.backgroundSecondary,
    borderWidth: theme.spacing.borderWidth.hairline,
    borderColor: theme.colors.border,
    gap: theme.spacing.xs,
  },
  categoryOptionSelected: {
    backgroundColor: theme.colors.coralLight,
    borderColor: theme.colors.coral,
  },
  categoryOptionIcon: {
    fontSize: theme.spacing.iconSize.md,
  },
  categoryOptionLabel: {
    fontSize: theme.typography.fontSize.sm,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textSecondary,
  },
  categoryOptionLabelSelected: {
    color: theme.colors.coral,
  },
  dateInput: {},
  calendarIcon: {
    fontSize: theme.spacing.iconSize.md,
  },
  actionsSection: {
    gap: theme.spacing.md,
    paddingTop: theme.spacing.md,
  },
  cancelButton: {
    paddingVertical: theme.spacing.md,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: theme.typography.fontSize.md,
    fontFamily: theme.typography.fontFamily.medium,
    fontWeight: theme.typography.fontWeight.medium,
    color: theme.colors.textSecondary,
  },
});