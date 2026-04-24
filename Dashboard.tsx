import { Link } from "react-router";
import { Upload, ShieldCheck, AlertTriangle, FileCheck, TrendingUp, Clock } from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      title: "Total Media Uploaded",
      value: "1,247",
      change: "+12.5%",
      icon: Upload,
      color: "#00d9ff",
    },
    {
      title: "Protected Assets",
      value: "1,198",
      change: "+8.3%",
      icon: ShieldCheck,
      color: "#00ff88",
    },
    {
      title: "Piracy Alerts",
      value: "23",
      change: "-15.2%",
      icon: AlertTriangle,
      color: "#ff3366",
    },
    {
      title: "Verified Files",
      value: "842",
      change: "+21.7%",
      icon: FileCheck,
      color: "#8b5cf6",
    },
  ];

  const recentActivity = [
    {
      id: 1,
      title: "NBA Finals Game 7 Highlights",
      action: "Protected",
      time: "2 hours ago",
      status: "success",
    },
    {
      id: 2,
      title: "World Cup Semi-Final Interview",
      action: "Piracy Detected",
      time: "5 hours ago",
      status: "alert",
    },
    {
      id: 3,
      title: "Olympics Opening Ceremony",
      action: "Verified",
      time: "1 day ago",
      status: "success",
    },
    {
      id: 4,
      title: "Tennis Championship Match",
      action: "Uploaded",
      time: "2 days ago",
      status: "neutral",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your digital asset protection</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="p-6 rounded-2xl bg-card border border-border hover:border-[#00d9ff]/50 transition-all group"
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${stat.color}20` }}
                >
                  <Icon className="w-6 h-6" style={{ color: stat.color }} />
                </div>
                <span
                  className={`text-sm px-2 py-1 rounded-full ${
                    stat.change.startsWith("+")
                      ? "bg-[#00ff88]/20 text-[#00ff88]"
                      : "bg-[#ff3366]/20 text-[#ff3366]"
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <h3 className="text-3xl font-bold mb-1">{stat.value}</h3>
              <p className="text-sm text-muted-foreground">{stat.title}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 p-6 rounded-2xl bg-card border border-border">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">Recent Activity</h2>
            <Link
              to="/dashboard/analytics"
              className="text-sm text-[#00d9ff] hover:underline flex items-center gap-1"
            >
              View all <TrendingUp className="w-4 h-4" />
            </Link>
          </div>
          <div className="space-y-4">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-4 p-4 rounded-xl bg-secondary/50 hover:bg-secondary transition-colors"
              >
                <div
                  className={`w-2 h-2 rounded-full ${
                    item.status === "success"
                      ? "bg-[#00ff88]"
                      : item.status === "alert"
                      ? "bg-[#ff3366]"
                      : "bg-[#00d9ff]"
                  }`}
                />
                <div className="flex-1">
                  <h4 className="font-medium">{item.title}</h4>
                  <p className="text-sm text-muted-foreground">{item.action}</p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {item.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#00d9ff]/10 via-card to-[#00ff88]/10 border border-[#00d9ff]/30">
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            <Link
              to="/dashboard/upload"
              className="block p-4 rounded-xl bg-card border border-border hover:border-[#00d9ff] transition-all group"
            >
              <div className="flex items-center gap-3">
                <Upload className="w-5 h-5 text-[#00d9ff]" />
                <div>
                  <h4 className="font-medium group-hover:text-[#00d9ff] transition-colors">
                    Upload Media
                  </h4>
                  <p className="text-xs text-muted-foreground">Protect new assets</p>
                </div>
              </div>
            </Link>
            <Link
              to="/dashboard/verify"
              className="block p-4 rounded-xl bg-card border border-border hover:border-[#00ff88] transition-all group"
            >
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-5 h-5 text-[#00ff88]" />
                <div>
                  <h4 className="font-medium group-hover:text-[#00ff88] transition-colors">
                    Verify Media
                  </h4>
                  <p className="text-xs text-muted-foreground">Check authenticity</p>
                </div>
              </div>
            </Link>
            <Link
              to="/dashboard/piracy-detection"
              className="block p-4 rounded-xl bg-card border border-border hover:border-[#ff3366] transition-all group"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-5 h-5 text-[#ff3366]" />
                <div>
                  <h4 className="font-medium group-hover:text-[#ff3366] transition-colors">
                    View Alerts
                  </h4>
                  <p className="text-xs text-muted-foreground">Check piracy reports</p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
