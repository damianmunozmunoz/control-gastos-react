import { createContext, useMemo, useReducer, type ReactNode } from "react"
import { BudgetReducer, initialState, type BudgetActions, type BudgetState } from "../reducers/BudgetReducer"

type BudgetContextProps = {
    state: BudgetState,
    dispatch: React.Dispatch<BudgetActions>,
    totalExpenses: number,
    remainingBudget: number,
}

type BudgetProviderProps = {
    children: ReactNode,
}

export const BudgetContext = createContext<BudgetContextProps>({} as BudgetContextProps)


export const BudgetProvider = ({ children }: BudgetProviderProps) => {
    const [state, dispatch] = useReducer(BudgetReducer, initialState)

    const totalExpenses = useMemo(() =>
        state.expenses.reduce((total, expense) => expense.amount + total, 0),
        [state.expenses])

    const remainingBudget = state.budget - totalExpenses

    return (
        <BudgetContext.Provider
            value={{
                state,
                dispatch,
                totalExpenses,
                remainingBudget
            }}
        >
            {children}
        </BudgetContext.Provider>
    )
}