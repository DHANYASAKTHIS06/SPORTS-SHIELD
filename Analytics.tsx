import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { TrendingUp, Upload, ShieldCheck, AlertTriangle } from "lucide-react";

export default function Analytics() {
  const uploadTrendData = [
    { month: "Oct", uploads: 145 },
    { month: "Nov", uploads: 178 },
    { month: "Dec", uploads: 210 },
    { month: "Jan", uploads: 198 },
    { month: "Feb", uploads: 234 },
    { month: "Mar", uploads: 267 },
    { month: "Apr", uploads: 289 },
  ];

  const piracyTrendData = [
    { month: "Oct", detections: 42 },
    { month: "Nov", detections: 38 },
    { month: "Dec", detections: 45 },
    { month: "Jan", detections: 35 },
    { month: "Feb", detections: 29 },
    { month: "Mar", detections: 26 },
    { month: "Apr", detections: 23 },
  ];

  const mediaDistribution = [
    { name: "Video", value: 68, color: "#00d9ff" },
    { name: "Images", value: 25, color: "#00ff88" },
    { name: "Other", value: 7, color: "#8b5cf6" },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Analytics Dashboard</h1>
        <p className="text-muted-foreground">
          Track your media protection and piracy detection trends
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Total Uploads", value: "1,247", icon: Upload, color: "#00d9ff" },
          { label: "Protected Assets", value: "1,198", icon: ShieldCheck, color: "#00ff88" },
          { label: "Avg. Detection Time", value: "2.4h", icon: TrendingUp, color: "#8b5cf6" },
          { label: "Active Alerts", value: "23", icon: AlertTriangle, color: "#ff3366" },
        ].map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="p-6 rounded-2xl bg-card border border-border">
              <div className="flex items-center justify-between mb-3">
                <Icon className="w-5 h-5" style={{ color: stat.color }} />
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <TrendingUp className="w-4 h-4" style={{ color: stat.color }} />
                </div>
              </div>
              <p className="text-3xl font-bold mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-card border border-border">
          <h2 className="text-xl font-bold mb-6">Upload Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={uploadTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="#8b92a8" />
              <YAxis stroke="#8b92a8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#131825",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                }}
              />
              <Line
                type="monotone"
                dataKey="uploads"
                stroke="#00d9ff"
                strokeWidth={3}
                dot={{ fill: "#00d9ff", r: 5 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border">
          <h2 className="text-xl font-bold mb-6">Piracy Detection Trends</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={piracyTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="month" stroke="#8b92a8" />
              <YAxis stroke="#8b92a8" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "#131825",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="detections" fill="#ff3366" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-card border border-border">
          <h2 className="text-xl font-bold mb-6">Media Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={mediaDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {mediaDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "#131825",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="grid grid-cols-3 gap-2 mt-4">
            {mediaDistribution.map((item, index) => (
              <div key={index} className="text-center">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm">{item.value}%</span>
                </div>
                <p className="text-xs text-muted-foreground">{item.name}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-2 p-6 rounded-2xl bg-gradient-to-br from-[#00d9ff]/10 via-card to-[#00ff88]/10 border border-[#00d9ff]/30">
          <h2 className="text-xl font-bold mb-6">Platform Breakdown</h2>
          <div className="space-y-4">
            {[
              { platform: "YouTube", count: 8, percentage: 35 },
              { platform: "Twitter/X", count: 5, percentage: 22 },
              { platform: "Facebook", count: 4, percentage: 17 },
              { platform: "TikTok", count: 4, percentage: 17 },
              { platform: "Instagram", count: 2, percentage: 9 },
            ].map((item, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>{item.platform}</span>
                  <span className="text-muted-foreground">
                    {item.count} detections ({item.percentage}%)
                  </span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#00d9ff] to-[#00ff88] transition-all duration-1000"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
