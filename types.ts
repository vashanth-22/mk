export type TransactionStatus =
  | 'IDLE'
  | 'PROCESSING'
  | 'SUCCESS'
  | 'BLOCKED'
  | 'ERROR';

export interface TransactionDetails {
  recipient: string;
  amount: number;
}

export interface BankAccount {
  id: string;
  name: string;
  provider: string; // e.g., 'MetroTrust', 'HorizonBank'
  balance: number;
  lastFour: string;
}

export type TransactionHistoryStatus = 'COMPLETED' | 'FAILED';

export interface Transaction {
  id: string;
  recipientName: string;
  recipientEmail: string;
  amount: number;
  date: string;
  status: TransactionHistoryStatus;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
}


// FIX: Add missing type definitions to resolve import errors.
export type ModelName = 'Logistic Regression' | 'Decision Tree' | 'XGBoost';

export interface ModelMetrics {
  name: ModelName;
  accuracy: number;
  precision: number;
  recall: number;
  f1: number;
  roc_auc: number;
}

export interface FeatureImportance {
  feature: string;
  importance: number;
}

export type RocDataPoint = {
  fpr: number;
} & Record<ModelName, number>;


export interface ChartData {
  name: string;
  value: number;
}

export type View = 'dashboard' | 'performance' | 'prediction' | 'info';

export interface TransactionInput {
  bank: string;
  transactionType: string;
  amount: number;
  isForeign: boolean;
  isHighRiskCountry: boolean;
  balance: number;
  hour: number;
}

export enum PredictionResult {
  PENDING = 'PENDING',
  SAFE = 'SAFE',
  FRAUD = 'FRAUD',
}