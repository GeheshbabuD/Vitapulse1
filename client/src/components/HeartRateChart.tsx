import React from 'react'
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, ReferenceLine } from 'recharts'

interface HeartRateChartProps {
  data: Array<{ time: string; heartRate: number }>
}

export function HeartRateChart({ data }: HeartRateChartProps) {
  return (
    <div className="h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <XAxis 
            dataKey="time" 
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }}
          />
          <YAxis 
            hide 
            domain={['dataMin - 10', 'dataMax + 10']}
          />
          {/* Heart rate zones */}
          <ReferenceLine y={60} stroke="hsl(var(--zone-recovery))" strokeDasharray="3 3" strokeOpacity={0.5} />
          <ReferenceLine y={80} stroke="hsl(var(--zone-fat-burn))" strokeDasharray="3 3" strokeOpacity={0.5} />
          <ReferenceLine y={100} stroke="hsl(var(--zone-cardio))" strokeDasharray="3 3" strokeOpacity={0.5} />
          
          <Line 
            type="monotone" 
            dataKey="heartRate" 
            stroke="hsl(var(--primary))" 
            strokeWidth={3}
            dot={{ fill: 'hsl(var(--primary))', strokeWidth: 0, r: 4 }}
            activeDot={{ r: 6, fill: 'hsl(var(--primary))' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}