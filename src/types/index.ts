export type ExpenseCategory =
  | 'housing'
  | 'food'
  | 'transport'
  | 'health'
  | 'entertainment'
  | 'clothing'
  | 'utilities'
  | 'subscriptions'
  | 'other'

export const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  housing: 'Wonen',
  food: 'Eten & drinken',
  transport: 'Transport',
  health: 'Gezondheid',
  entertainment: 'Entertainment',
  clothing: 'Kleding',
  utilities: 'Nutsvoorzieningen',
  subscriptions: 'Abonnementen',
  other: 'Overig',
}

export const CATEGORY_COLORS: Record<ExpenseCategory, string> = {
  housing: '#6366f1',
  food: '#22c55e',
  transport: '#f59e0b',
  health: '#ec4899',
  entertainment: '#8b5cf6',
  clothing: '#06b6d4',
  utilities: '#f97316',
  subscriptions: '#14b8a6',
  other: '#94a3b8',
}

export interface FixedExpenseVersion {
  effectiveFrom: string
  amount: number
}

export interface FixedExpense {
  id: string
  name: string
  category: ExpenseCategory
  versions: FixedExpenseVersion[]
}

export interface SalaryVersion {
  effectiveFrom: string
  amount: number
}

export interface SavingsGoalVersion {
  effectiveFrom: string
  amount: number
}

export interface AppSettings {
  salaryVersions: SalaryVersion[]
  savingsGoalVersions: SavingsGoalVersion[]
}

export interface ExpenseEntry {
  id: string
  date: string
  amount: number
  category: ExpenseCategory
  description: string
}

export interface WeekSummary {
  weekStart: Date
  weekEnd: Date
  weeklyBudget: number
  carryOver: number
  adjustedBudget: number
  spent: number
  remaining: number
  isOverBudget: boolean
}
