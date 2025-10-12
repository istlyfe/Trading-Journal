"use client"

import React, { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Trade } from '@/types/trade'
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react'

interface CalendarViewProps {
  trades: Trade[]
  isLoading?: boolean
}

export function CalendarView({ trades, isLoading }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date())

  // Calculate daily P&L data
  const dailyData = useMemo(() => {
    const data = new Map<string, { pnl: number; trades: number; date: Date }>()
    
    trades.forEach(trade => {
      if (trade.status === 'closed' && trade.exitTime) {
        const date = new Date(trade.exitTime)
        const dateKey = date.toISOString().split('T')[0]
        const existing = data.get(dateKey) || { pnl: 0, trades: 0, date }
        existing.pnl += trade.netPnl
        existing.trades += 1
        data.set(dateKey, existing)
      }
    })
    
    return data
  }, [trades])

  // Get calendar days for current month
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear()
    const month = currentDate.getMonth()
    const firstDay = new Date(year, month, 1)
    const startDate = new Date(firstDay)
    startDate.setDate(startDate.getDate() - firstDay.getDay())
    
    const days = []
    const current = new Date(startDate)
    
    for (let i = 0; i < 42; i++) {
      const dateKey = current.toISOString().split('T')[0]
      const dayData = dailyData.get(dateKey)
      
      days.push({
        date: new Date(current),
        isCurrentMonth: current.getMonth() === month,
        pnl: dayData?.pnl || 0,
        trades: dayData?.trades || 0,
        hasData: !!dayData
      })
      
      current.setDate(current.getDate() + 1)
    }
    
    return days
  }, [currentDate, dailyData])

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev)
      if (direction === 'prev') {
        newDate.setMonth(newDate.getMonth() - 1)
      } else {
        newDate.setMonth(newDate.getMonth() + 1)
      }
      return newDate
    })
  }

  const getPnlColor = (pnl: number) => {
    if (pnl > 0) return 'bg-green-100 text-green-800 border-green-200'
    if (pnl < 0) return 'bg-red-100 text-red-800 border-red-200'
    return 'bg-gray-100 text-gray-800 border-gray-200'
  }

  const getPnlIntensity = (pnl: number) => {
    const absPnl = Math.abs(pnl)
    if (absPnl >= 1000) return 'border-2'
    if (absPnl >= 500) return 'border-2'
    if (absPnl >= 100) return 'border'
    return 'border'
  }

  if (isLoading) {
    return (
      <Card className="animate-pulse">
        <CardContent className="p-6">
          <div className="h-8 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="grid grid-cols-7 gap-2">
            {[...Array(42)].map((_, i) => (
              <div key={i} className="h-20 bg-gray-200 rounded"></div>
            ))}
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5" />
            Daily P&L Calendar
          </CardTitle>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth('prev')}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-lg font-semibold min-w-[200px] text-center">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateMonth('next')}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="text-center text-sm font-medium text-muted-foreground p-2">
              {day}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day, index) => (
            <div
              key={index}
              className={`
                min-h-[100px] p-3 rounded-xl border-2 transition-all duration-200 cursor-pointer
                ${day.isCurrentMonth ? 'bg-background hover:bg-muted/50' : 'bg-muted/20 hover:bg-muted/40'}
                ${day.hasData ? getPnlColor(day.pnl) : 'border-gray-200 hover:border-gray-300'}
                ${day.hasData ? getPnlIntensity(day.pnl) : ''}
                hover:shadow-lg hover:scale-105 group
                ${day.date.toDateString() === new Date().toDateString() ? 'ring-2 ring-blue-500 ring-opacity-50' : ''}
              `}
            >
              <div className={`text-sm font-semibold mb-2 ${day.isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'}`}>
                {day.date.getDate()}
                {day.date.toDateString() === new Date().toDateString() && (
                  <span className="ml-1 text-xs text-blue-600">●</span>
                )}
              </div>
              
              {day.hasData ? (
                <div className="space-y-1">
                  <div className={`text-xs font-bold ${day.pnl >= 0 ? 'text-green-800' : 'text-red-800'}`}>
                    ${day.pnl.toFixed(0)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {day.trades} trade{day.trades !== 1 ? 's' : ''}
                  </div>
                  <div className={`w-full h-1 rounded-full ${day.pnl >= 0 ? 'bg-green-500' : 'bg-red-500'} opacity-60`}></div>
                </div>
              ) : (
                <div className="text-xs text-muted-foreground opacity-50">
                  No trades
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-100 border-2 border-green-200 rounded"></div>
            <span>Profitable Day</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-100 border-2 border-red-200 rounded"></div>
            <span>Losing Day</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-100 border border-gray-200 rounded"></div>
            <span>No Trades</span>
          </div>
        </div>

        {/* Monthly Summary */}
        <div className="mt-6 p-6 bg-gradient-to-r from-muted/30 to-muted/50 rounded-xl border">
          <h4 className="font-bold text-lg mb-4 flex items-center gap-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
            Monthly Summary
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center p-3 bg-background/50 rounded-lg">
              <div className="text-muted-foreground text-sm mb-1">Total P&L</div>
              <div className={`text-xl font-bold ${calendarDays.reduce((sum, day) => sum + day.pnl, 0) >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                ${calendarDays.reduce((sum, day) => sum + day.pnl, 0).toFixed(2)}
              </div>
            </div>
            <div className="text-center p-3 bg-background/50 rounded-lg">
              <div className="text-muted-foreground text-sm mb-1">Trading Days</div>
              <div className="text-xl font-bold text-blue-600">
                {calendarDays.filter(day => day.hasData).length}
              </div>
            </div>
            <div className="text-center p-3 bg-background/50 rounded-lg">
              <div className="text-muted-foreground text-sm mb-1">Total Trades</div>
              <div className="text-xl font-bold text-purple-600">
                {calendarDays.reduce((sum, day) => sum + day.trades, 0)}
              </div>
            </div>
            <div className="text-center p-3 bg-background/50 rounded-lg">
              <div className="text-muted-foreground text-sm mb-1">Avg Daily P&L</div>
              <div className={`text-xl font-bold ${calendarDays.filter(day => day.hasData).length > 0 ? (calendarDays.reduce((sum, day) => sum + day.pnl, 0) / calendarDays.filter(day => day.hasData).length >= 0 ? 'text-green-600' : 'text-red-600') : 'text-gray-600'}`}>
                ${calendarDays.filter(day => day.hasData).length > 0 ? (calendarDays.reduce((sum, day) => sum + day.pnl, 0) / calendarDays.filter(day => day.hasData).length).toFixed(2) : '0.00'}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
