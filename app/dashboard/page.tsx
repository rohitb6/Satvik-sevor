"use client"

import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"

const temperatureData = [
  { time: "10:00", temp: 65, status: "optimal" },
  { time: "11:00", temp: 68, status: "optimal" },
  { time: "12:00", temp: 72, status: "optimal" },
  { time: "13:00", temp: 75, status: "high" },
  { time: "14:00", temp: 78, status: "high" },
  { time: "15:00", temp: 72, status: "optimal" },
]

const saltTrendData = [
  { batch: "1", salt: 4.2, target: 4.5 },
  { batch: "2", salt: 4.4, target: 4.5 },
  { batch: "3", salt: 4.6, target: 4.5 },
  { batch: "4", salt: 4.3, target: 4.5 },
  { batch: "5", salt: 4.5, target: 4.5 },
  { batch: "6", salt: 4.4, target: 4.5 },
]

const spicinessTrendData = [
  { batch: "1", spice: 320, target: 350 },
  { batch: "2", spice: 340, target: 350 },
  { batch: "3", spice: 360, target: 350 },
  { batch: "4", spice: 345, target: 350 },
  { batch: "5", spice: 350, target: 350 },
  { batch: "6", spice: 355, target: 350 },
]

const consistencyData = [
  { name: "Perfect", value: 65, fill: "#00a854" },
  { name: "Good", value: 25, fill: "#1890ff" },
  { name: "Needs Adjustment", value: 10, fill: "#faad14" },
]

const radarData = [
  { dimension: "Salt", value: 88, fullMark: 100 },
  { dimension: "Sweetness", value: 92, fullMark: 100 },
  { dimension: "Sourness", value: 85, fullMark: 100 },
  { dimension: "Spiciness", value: 90, fullMark: 100 },
  { dimension: "Temperature", value: 87, fullMark: 100 },
]

const GaugeMeter = ({ value, max, label, color }: { value: number; max: number; label: string; color: string }) => {
  const percentage = (value / max) * 100
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 100 100" className="w-full h-full">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#f0f0f0" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r="45"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={`${(percentage / 100) * 283} 283`}
            strokeLinecap="round"
          />
          <text x="50" y="55" textAnchor="middle" fontSize="20" fontWeight="bold" fill={color}>
            {value}
          </text>
        </svg>
      </div>
      <p className="text-sm font-medium text-foreground">{label}</p>
    </div>
  )
}

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <main className="pt-20">
        {/* Page Header */}
        <section className="bg-gradient-to-b from-accent/10 to-background py-8 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">Live Analytics Dashboard</h1>
            <p className="text-foreground/60">Real-time taste sensor data and consistency metrics</p>
          </div>
        </section>

        {/* Dashboard Content */}
        <section className="py-8 px-4 sm:px-6 lg:px-8 bg-muted/30">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Gauge Meters Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <Card>
                <CardContent className="pt-8 flex flex-col items-center">
                  <GaugeMeter value={7.2} max={10} label="Salt Level" color="rgba(229, 124, 47, 1)" />
                  <p className="text-xs text-foreground/60 mt-2">g/L (Ideal: 4.5)</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-8 flex flex-col items-center">
                  <GaugeMeter value={350} max={400} label="Spiciness" color="rgba(186, 74, 0, 1)" />
                  <p className="text-xs text-foreground/60 mt-2">SHU (Ideal: 350)</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-8 flex flex-col items-center">
                  <GaugeMeter value={72} max={100} label="Temperature" color="rgba(255, 140, 0, 1)" />
                  <p className="text-xs text-foreground/60 mt-2">°C (Optimal: 65-70)</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-8 flex flex-col items-center">
                  <GaugeMeter value={88} max={100} label="Sweetness" color="rgba(255, 190, 59, 1)" />
                  <p className="text-xs text-foreground/60 mt-2">% (Ideal: 85-90)</p>
                </CardContent>
              </Card>
            </div>

            {/* Temperature Trend */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <span className="text-2xl">🌡️</span> Temperature Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={temperatureData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="temp" stroke="#ff8c00" name="Temperature (°C)" />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Salt & Spiciness Trends */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">🧂</span> Salt Level Trend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={saltTrendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="batch" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="salt" stroke="#e57c2f" name="Actual" />
                      <Line type="monotone" dataKey="target" stroke="#999" strokeDasharray="5 5" name="Target" />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <span className="text-2xl">🌶️</span> Spiciness Trend
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={spicinessTrendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="batch" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="spice" fill="#ba4a00" name="Actual" />
                      <Bar dataKey="target" fill="#e57c2f" name="Target" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Radar & Pie Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Batch Quality Score</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <RadarChart data={radarData}>
                      <PolarGrid />
                      <PolarAngleAxis dataKey="dimension" />
                      <PolarRadiusAxis />
                      <Radar name="Quality Score" dataKey="value" stroke="#e57c2f" fill="#e57c2f" fillOpacity={0.6} />
                      <Legend />
                      <Tooltip />
                    </RadarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Consistency Distribution</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center justify-center h-80">
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={consistencyData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={100}
                        paddingAngle={2}
                        dataKey="value"
                      >
                        {consistencyData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Alerts */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {[
                    { type: "warning", msg: "Temperature exceeds optimal range (75°C)", time: "2 min ago" },
                    { type: "info", msg: "Batch 6 consistency score: 92%", time: "5 min ago" },
                    { type: "success", msg: "Salt level normalized to target", time: "12 min ago" },
                  ].map((alert, i) => (
                    <div key={i} className="p-3 rounded-lg border border-border flex items-center gap-3">
                      <span className="text-xl">
                        {alert.type === "warning" ? "⚠️" : alert.type === "info" ? "ℹ️" : "✅"}
                      </span>
                      <div className="flex-1">
                        <p className="text-foreground text-sm font-medium">{alert.msg}</p>
                      </div>
                      <p className="text-xs text-foreground/60">{alert.time}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Batch Comparison */}
            <Card>
              <CardHeader>
                <CardTitle>Batch-wise Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-muted border-b border-border">
                      <tr>
                        <th className="px-4 py-2 text-left font-semibold">Batch</th>
                        <th className="px-4 py-2 text-left font-semibold">Salt</th>
                        <th className="px-4 py-2 text-left font-semibold">Sweetness</th>
                        <th className="px-4 py-2 text-left font-semibold">Sourness</th>
                        <th className="px-4 py-2 text-left font-semibold">Spiciness</th>
                        <th className="px-4 py-2 text-left font-semibold">Temp</th>
                        <th className="px-4 py-2 text-left font-semibold">Score</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {["Batch 1", "Batch 2", "Batch 3", "Batch 4", "Batch 5", "Batch 6"].map((batch, i) => (
                        <tr key={i} className="hover:bg-muted/50">
                          <td className="px-4 py-3">{batch}</td>
                          <td className="px-4 py-3">4.2g/L</td>
                          <td className="px-4 py-3">88%</td>
                          <td className="px-4 py-3">3.2pH</td>
                          <td className="px-4 py-3">320SHU</td>
                          <td className="px-4 py-3">68°C</td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                              95%
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
