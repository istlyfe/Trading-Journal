"use client"

import React, { useState } from 'react'
import { Plus, ChevronDown, Upload, Edit3 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface AddTradeDropdownProps {
  onManualEntry: () => void
  onTradovateImport: () => void
}

export function AddTradeDropdown({ onManualEntry, onTradovateImport }: AddTradeDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)

  const handleManualEntry = () => {
    onManualEntry()
    setIsOpen(false)
  }

  const handleTradovateImport = () => {
    onTradovateImport()
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2"
      >
        <Plus className="h-4 w-4" />
        Add Trade
        <ChevronDown className="h-4 w-4" />
      </Button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown Menu */}
          <div className="absolute top-full right-0 mt-2 w-56 bg-background border border-border rounded-md shadow-lg z-20">
            <div className="py-1">
              <button
                onClick={handleManualEntry}
                className="w-full px-4 py-3 text-left hover:bg-muted flex items-center gap-3 text-sm"
              >
                <Edit3 className="h-4 w-4 text-blue-600" />
                <div>
                  <div className="font-medium">Manual Entry</div>
                  <div className="text-xs text-muted-foreground">Enter trade details manually</div>
                </div>
              </button>
              
              <div className="border-t border-border my-1" />
              
              <button
                onClick={handleTradovateImport}
                className="w-full px-4 py-3 text-left hover:bg-muted flex items-center gap-3 text-sm"
              >
                <Upload className="h-4 w-4 text-green-600" />
                <div>
                  <div className="font-medium">Import from Tradovate</div>
                  <div className="text-xs text-muted-foreground">Upload CSV file from Tradovate</div>
                </div>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
