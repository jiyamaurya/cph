"use client";

import { Card } from "@/components/ui/primitives";
import { weeklyActivity } from "@/lib/data";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

export function ActivityChart() {
  return (
    <Card initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.12 }} className="p-6">
      <div className="mb-1 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-text">Alert activity, last 7 days</h3>
      </div>
      <div className="mb-4 flex items-center gap-4 text-[11px] text-text-faint">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-red" /> New alerts
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-cyan" /> Resolved
        </span>
      </div>
      <div className="h-56 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklyActivity} margin={{ top: 4, right: 8, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="alertsGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#EF6262" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#EF6262" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="resolvedGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3DD6D0" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#3DD6D0" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1a2338" vertical={false} />
            <XAxis dataKey="day" stroke="#5d6a8a" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis stroke="#5d6a8a" fontSize={11} tickLine={false} axisLine={false} width={24} />
            <Tooltip
              contentStyle={{
                background: "#121A2B",
                border: "1px solid #232E47",
                borderRadius: 10,
                fontSize: 12,
              }}
              labelStyle={{ color: "#93A0BD" }}
            />
            <Area type="monotone" dataKey="alerts" stroke="#EF6262" strokeWidth={2} fill="url(#alertsGrad)" />
            <Area type="monotone" dataKey="resolved" stroke="#3DD6D0" strokeWidth={2} fill="url(#resolvedGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
