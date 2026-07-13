import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import type {
  AppSettings,
  ExpenseCategory,
  ExpenseEntry,
  FixedExpense,
  FixedExpenseVersion,
} from '@/types'
import { generateId } from '@/lib/uuid'

interface BudgetState {
  settings: AppSettings
  fixedExpenses: FixedExpense[]
  entries: ExpenseEntry[]

  isAddExpenseOpen: boolean
  editingEntryId: string | null

  setSalary: (amount: number, effectiveFrom: string) => void
  removeSalaryVersion: (effectiveFrom: string) => void
  setSavingsGoal: (amount: number, effectiveFrom: string) => void
  removeSavingsGoalVersion: (effectiveFrom: string) => void

  addFixedExpense: (name: string, category: ExpenseCategory, amount: number, effectiveFrom: string) => void
  updateFixedExpenseAmount: (id: string, amount: number, effectiveFrom: string) => void
  updateFixedExpenseMeta: (id: string, name: string, category: ExpenseCategory) => void
  removeFixedExpense: (id: string) => void

  addEntry: (data: Omit<ExpenseEntry, 'id'>) => void
  updateEntry: (id: string, data: Partial<Omit<ExpenseEntry, 'id'>>) => void
  removeEntry: (id: string) => void

  openAddExpense: () => void
  closeAddExpense: () => void
  openEditExpense: (id: string) => void
}

function upsertVersion<T extends { effectiveFrom: string }>(
  versions: T[],
  newVersion: T,
): T[] {
  const filtered = versions.filter((v) => v.effectiveFrom !== newVersion.effectiveFrom)
  return [...filtered, newVersion].sort((a, b) =>
    a.effectiveFrom.localeCompare(b.effectiveFrom),
  )
}

export const useBudgetStore = create<BudgetState>()(
  persist(
    (set) => ({
      settings: {
        salaryVersions: [],
        savingsGoalVersions: [],
      },
      fixedExpenses: [],
      entries: [],
      isAddExpenseOpen: false,
      editingEntryId: null,

      setSalary: (amount, effectiveFrom) =>
        set((s) => ({
          settings: {
            ...s.settings,
            salaryVersions: upsertVersion(s.settings.salaryVersions, { effectiveFrom, amount }),
          },
        })),

      removeSalaryVersion: (effectiveFrom) =>
        set((s) => ({
          settings: {
            ...s.settings,
            salaryVersions: s.settings.salaryVersions.filter(
              (v) => v.effectiveFrom !== effectiveFrom,
            ),
          },
        })),

      setSavingsGoal: (amount, effectiveFrom) =>
        set((s) => ({
          settings: {
            ...s.settings,
            savingsGoalVersions: upsertVersion(s.settings.savingsGoalVersions, { effectiveFrom, amount }),
          },
        })),

      removeSavingsGoalVersion: (effectiveFrom) =>
        set((s) => ({
          settings: {
            ...s.settings,
            savingsGoalVersions: s.settings.savingsGoalVersions.filter(
              (v) => v.effectiveFrom !== effectiveFrom,
            ),
          },
        })),

      addFixedExpense: (name, category, amount, effectiveFrom) =>
        set((s) => ({
          fixedExpenses: [
            ...s.fixedExpenses,
            {
              id: generateId(),
              name,
              category,
              versions: [{ effectiveFrom, amount }] satisfies FixedExpenseVersion[],
            },
          ],
        })),

      updateFixedExpenseAmount: (id, amount, effectiveFrom) =>
        set((s) => ({
          fixedExpenses: s.fixedExpenses.map((fe) =>
            fe.id === id
              ? { ...fe, versions: upsertVersion(fe.versions, { effectiveFrom, amount }) }
              : fe,
          ),
        })),

      updateFixedExpenseMeta: (id, name, category) =>
        set((s) => ({
          fixedExpenses: s.fixedExpenses.map((fe) =>
            fe.id === id ? { ...fe, name, category } : fe,
          ),
        })),

      removeFixedExpense: (id) =>
        set((s) => ({
          fixedExpenses: s.fixedExpenses.filter((fe) => fe.id !== id),
        })),

      addEntry: (data) =>
        set((s) => ({
          entries: [...s.entries, { ...data, id: generateId() }],
        })),

      updateEntry: (id, data) =>
        set((s) => ({
          entries: s.entries.map((e) => (e.id === id ? { ...e, ...data } : e)),
        })),

      removeEntry: (id) =>
        set((s) => ({
          entries: s.entries.filter((e) => e.id !== id),
        })),

      openAddExpense: () => set({ isAddExpenseOpen: true, editingEntryId: null }),
      closeAddExpense: () => set({ isAddExpenseOpen: false, editingEntryId: null }),
      openEditExpense: (id) => set({ isAddExpenseOpen: true, editingEntryId: id }),
    }),
    {
      name: 'budget-app-v1',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        settings: state.settings,
        fixedExpenses: state.fixedExpenses,
        entries: state.entries,
      }),
      version: 1,
    },
  ),
)
