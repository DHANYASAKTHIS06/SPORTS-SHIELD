import { AlertTriangle, ExternalLink, ShieldAlert, TrendingDown, Filter } from "lucide-react";

export default function PiracyDetection() {
  const detectedMedia = [
    {
      id: 1,
      title: "NBA Finals Game 7 Highlights",
      platform: "YouTube",
      url: "youtube.com/watch?v=abc123",
      confidence: 98,
      detectedAt: "2 hours ago",
      status: "high",
    },
    {
      id: 2,
      title: "World Cup Semi-Final Interview",
      platform: "Twitter/X",
      url: "x.com/user/status/123456",
      confidence: 92,
      detectedAt: "5 hours ago",
      status: "high",
    },
    {
      id: 3,
      title: "Olympics Opening Ceremony",
      platform: "TikTok",
      url: "tiktok.com/@user/video/789",
      confidence: 85,
      detectedAt: "1 day ago",
      status: "medium",
    },
    {
      id: 4,
      title: "Tennis Championship Match",
      platform: "Facebook",
      url: "facebook.com/video/456789",
      confidence: 76,
      detectedAt: "2 days ago",
      status: "medium",
    },
    {
      id: 5,
      title: "Golf Masters Tournament",
      platform: "Instagram",
      url: "instagram.com/p/abc123",
      confidence: 65,
      detectedAt: "3 days ago",
      status: "low",
    },
  ];

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return "#ff3366";
    if (confidence >= 75) return "#f59e0b";
    return "#8b5cf6";
  };

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Piracy Detection</h1>
          <p className="text-muted-foreground">
            AI-powered monitoring across platforms for unauthorized content
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary hover:bg-secondary/70 transition-colors">
          <Filter className="w-4 h-4" />
          <span>Filter</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-gradient-to-br from-[#ff3366]/20 to-card border border-[#ff3366]/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-[#ff3366]/20 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-[#ff3366]" />
            </div>
            <div>
              <p className="text-3xl font-bold">23</p>
              <p className="text-sm text-muted-foreground">Active Alerts</p>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-[#00ff88]/20 flex items-center justify-center">
              <ShieldAlert className="w-6 h-6 text-[#00ff88]" />
            </div>
            <div>
              <p className="text-3xl font-bold">147</p>
              <p className="text-sm text-muted-foreground">Resolved Cases</p>
            </div>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-[#00d9ff]/20 flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-[#00d9ff]" />
            </div>
            <div>
              <p className="text-3xl font-bold">-15%</p>
              <p className="text-sm text-muted-foreground">vs Last Month</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-card border border-border">
        <h2 className="text-xl font-bold mb-6">Detected Content</h2>
        <div className="space-y-4">
          {detectedMedia.map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-xl bg-secondary/50 border border-border hover:border-[#ff3366]/50 transition-all group"
            >
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-start gap-3 mb-2">
                    <AlertTriangle
                      className="w-5 h-5 mt-1 flex-shrink-0"
                      style={{ color: getConfidenceColor(item.confidence) }}
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          Platform: <span className="text-foreground">{item.platform}</span>
                        </span>
                        <span>•</span>
                        <span>{item.detectedAt}</span>
                      </div>
                    </div>
                  </div>
                  <div className="ml-8">
                    <a
                      href={`https://${item.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#00d9ff] hover:underline flex items-center gap-1"
                    >
                      {item.url} <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4 md:flex-row flex-col md:ml-4">
                  <div className="text-center">
                    <div className="relative w-16 h-16">
                      <svg className="transform -rotate-90 w-16 h-16">
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke="currentColor"
                          strokeWidth="6"
                          fill="none"
                          className="text-secondary"
                        />
                        <circle
                          cx="32"
                          cy="32"
                          r="28"
                          stroke={getConfidenceColor(item.confidence)}
                          strokeWidth="6"
                          fill="none"
                          strokeDasharray={`${item.confidence * 1.76} ${176 - item.confidence * 1.76}`}
                          className="transition-all duration-1000"
                        />
                      </svg>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-sm font-bold">{item.confidence}%</span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Confidence</p>
                  </div>

                  <button className="px-4 py-2 rounded-lg bg-[#ff3366]/20 text-[#ff3366] hover:bg-[#ff3366]/30 transition-colors whitespace-nowrap">
                    Take Action
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
