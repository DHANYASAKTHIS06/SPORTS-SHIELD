import { User, Bell, Shield, Key, Webhook } from "lucide-react";

export default function Settings() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">Manage your account and preferences</p>
      </div>

      <div className="space-y-6">
        <div className="p-6 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-[#00d9ff]/20 flex items-center justify-center">
              <User className="w-5 h-5 text-[#00d9ff]" />
            </div>
            <h2 className="text-xl font-bold">Profile Settings</h2>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Full Name</label>
                <input
                  type="text"
                  defaultValue="Admin User"
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-[#00d9ff] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Email</label>
                <input
                  type="email"
                  defaultValue="admin@sportshield.io"
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-[#00d9ff] transition-colors"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Organization</label>
              <input
                type="text"
                defaultValue="ESPN Sports Network"
                className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-[#00d9ff] transition-colors"
              />
            </div>
            <button className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-background font-medium hover:shadow-xl hover:shadow-[#00d9ff]/50 transition-all">
              Save Changes
            </button>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-[#00ff88]/20 flex items-center justify-center">
              <Bell className="w-5 h-5 text-[#00ff88]" />
            </div>
            <h2 className="text-xl font-bold">Notifications</h2>
          </div>

          <div className="space-y-4">
            {[
              { label: "Piracy Detection Alerts", description: "Get notified when unauthorized content is detected" },
              { label: "Upload Confirmations", description: "Receive confirmation when media is successfully protected" },
              { label: "Weekly Reports", description: "Get weekly analytics reports via email" },
              { label: "System Updates", description: "Stay informed about platform updates and new features" },
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-secondary/50">
                <div>
                  <h4 className="font-medium mb-1">{item.label}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                <label className="relative inline-block w-12 h-6">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-12 h-6 bg-muted rounded-full peer peer-checked:bg-gradient-to-r peer-checked:from-[#00d9ff] peer-checked:to-[#00ff88] transition-all cursor-pointer" />
                  <div className="absolute left-1 top-1 w-4 h-4 bg-background rounded-full transition-transform peer-checked:translate-x-6" />
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-[#8b5cf6]/20 flex items-center justify-center">
              <Shield className="w-5 h-5 text-[#8b5cf6]" />
            </div>
            <h2 className="text-xl font-bold">Security</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-2">Current Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-[#00d9ff] transition-colors"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-muted-foreground mb-2">New Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-[#00d9ff] transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-2">Confirm Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-[#00d9ff] transition-colors"
                />
              </div>
            </div>
            <button className="px-6 py-3 rounded-lg bg-secondary hover:bg-secondary/70 transition-colors">
              Update Password
            </button>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-[#f59e0b]/20 flex items-center justify-center">
              <Webhook className="w-5 h-5 text-[#f59e0b]" />
            </div>
            <h2 className="text-xl font-bold">API Integration</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-muted-foreground mb-2">API Key</label>
              <div className="flex gap-3">
                <input
                  type="text"
                  defaultValue="sk_live_********************************"
                  className="flex-1 px-4 py-3 bg-secondary border border-border rounded-lg font-mono text-sm"
                  readOnly
                />
                <button className="px-4 py-3 rounded-lg bg-secondary hover:bg-secondary/70 transition-colors">
                  <Key className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="p-4 rounded-lg bg-secondary/50 border border-border">
              <p className="text-sm text-muted-foreground">
                Use this API key to integrate SportShield protection into your applications.
                Keep this key secure and never share it publicly.
              </p>
            </div>
            <button className="px-6 py-3 rounded-lg border border-[#00d9ff] text-[#00d9ff] hover:bg-[#00d9ff]/10 transition-colors">
              Generate New Key
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
