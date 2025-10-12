"use client"

import { AccountManagement } from "@/components/AccountManagement"
import { useAccounts } from "@/hooks/useAccounts"

export default function AccountsPage() {
  const {
    accounts,
    createAccount,
    updateAccount,
    deleteAccount
  } = useAccounts()

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <AccountManagement
          accounts={accounts}
          onAccountCreate={createAccount}
          onAccountUpdate={updateAccount}
          onAccountDelete={deleteAccount}
        />
      </div>
    </div>
  )
}
