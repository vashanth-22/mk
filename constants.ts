
import type { ModelMetrics, FeatureImportance, RocDataPoint, ChartData } from './types';
import { ModelName } from './types';

export const MODEL_METRICS: ModelMetrics[] = [
  { name: 'Logistic Regression', accuracy: 0.92, precision: 0.85, recall: 0.88, f1: 0.86, roc_auc: 0.93 },
  { name: 'Decision Tree', accuracy: 0.95, precision: 0.91, recall: 0.94, f1: 0.92, roc_auc: 0.96 },
  { name: 'XGBoost', accuracy: 0.98, precision: 0.97, recall: 0.96, f1: 0.965, roc_auc: 0.99 },
];

export const FEATURE_IMPORTANCE_DATA: FeatureImportance[] = [
  { feature: 'Amount', importance: 0.35 },
  { feature: 'High-Risk Country', importance: 0.25 },
  { feature: 'Transaction Type', importance: 0.18 },
  { feature: 'Is Foreign', importance: 0.12 },
  { feature: 'Hour', importance: 0.07 },
  { feature: 'Balance', importance: 0.03 },
];

export const ROC_DATA: RocDataPoint[] = [
  { fpr: 0.0, 'Logistic Regression': 0.0, 'Decision Tree': 0.0, 'XGBoost': 0.0 },
  { fpr: 0.1, 'Logistic Regression': 0.55, 'Decision Tree': 0.65, 'XGBoost': 0.75 },
  { fpr: 0.2, 'Logistic Regression': 0.75, 'Decision Tree': 0.85, 'XGBoost': 0.92 },
  { fpr: 0.3, 'Logistic Regression': 0.83, 'Decision Tree': 0.90, 'XGBoost': 0.95 },
  { fpr: 0.4, 'Logistic Regression': 0.88, 'Decision Tree': 0.93, 'XGBoost': 0.97 },
  { fpr: 0.5, 'Logistic Regression': 0.91, 'Decision Tree': 0.95, 'XGBoost': 0.98 },
  { fpr: 0.6, 'Logistic Regression': 0.93, 'Decision Tree': 0.96, 'XGBoost': 0.985 },
  { fpr: 0.7, 'Logistic Regression': 0.95, 'Decision Tree': 0.97, 'XGBoost': 0.99 },
  { fpr: 0.8, 'Logistic Regression': 0.97, 'Decision Tree': 0.98, 'XGBoost': 0.995 },
  { fpr: 0.9, 'Logistic Regression': 0.98, 'Decision Tree': 0.99, 'XGBoost': 0.998 },
  { fpr: 1.0, 'Logistic Regression': 1.0, 'Decision Tree': 1.0, 'XGBoost': 1.0 },
];

export const FRAUD_DISTRIBUTION_DATA: ChartData[] = [
    { name: 'Safe Transactions', value: 4850 },
    { name: 'Fraudulent Transactions', value: 150 },
];

export const BANKS: string[] = ['MetroTrust', 'HorizonBank', 'GlobalOne', 'Apex Financial', 'Stellar Bank'];
export const TRANSACTION_TYPES: string[] = ['Purchase', 'Transfer', 'Cash Withdrawal', 'Bill Payment', 'Refund'];

export const MODEL_COLORS: Record<ModelName, string> = {
  'Logistic Regression': '#3b82f6', // blue-500
  'Decision Tree': '#22c55e', // green-500
  'XGBoost': '#ef4444' // red-500
};
