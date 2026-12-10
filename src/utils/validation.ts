import { FormErrors } from '../types';

export const validateName = (name: string): string | undefined => {
  if (!name.trim()) {
    return 'O nome é obrigatório';
  }
  if (name.trim().length < 2) {
    return 'O nome deve ter pelo menos 2 caracteres';
  }
  if (name.trim().length > 50) {
    return 'O nome não pode ter mais de 50 caracteres';
  }
  return undefined;
};

export const validateAmount = (amount: string): string | undefined => {
  if (!amount.trim()) {
    return 'O valor é obrigatório';
  }
  const parsed = parseFloat(amount.replace(',', '.'));
  if (isNaN(parsed)) {
    return 'Insira um valor válido';
  }
  if (parsed <= 0) {
    return 'O valor deve ser maior que zero';
  }
  if (parsed > 999999.99) {
    return 'O valor não pode exceder 999.999,99';
  }
  const decimals = (amount.split(',')[1] || amount.split('.')[1] || '').length;
  if (decimals > 2) {
    return 'Máximo 2 casas decimais';
  }
  return undefined;
};

export const validateCategory = (category: string): string | undefined => {
  if (!category) {
    return 'Selecione uma categoria';
  }
  return undefined;
};

export const validateDate = (date: Date | string | null): string | undefined => {
  if (!date) {
    return 'A data é obrigatória';
  }
  const d = new Date(date);
  if (isNaN(d.getTime())) {
    return 'Data inválida';
  }
  const now = new Date();
  now.setHours(23, 59, 59, 999);
  if (d > now) {
    return 'A data não pode ser no futuro';
  }
  return undefined;
};

export const validateForm = (values: {
  name: string;
  amount: string;
  category: string;
  date: Date | string | null;
}): FormErrors => {
  const errors: FormErrors = {};

  const nameError = validateName(values.name);
  if (nameError) errors.name = nameError;

  const amountError = validateAmount(values.amount);
  if (amountError) errors.amount = amountError;

  const categoryError = validateCategory(values.category);
  if (categoryError) errors.category = categoryError;

  const dateError = validateDate(values.date);
  if (dateError) errors.date = dateError;

  return errors;
};

export const hasErrors = (errors: FormErrors): boolean => {
  return Object.values(errors).some(error => error !== undefined);
};