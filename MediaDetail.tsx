import { useParams, Link } from "react-router";
import {
  ArrowLeft,
  Download,
  Share2,
  AlertCircle,
  Hash,
  User,
  Clock,
  ShieldCheck,
  CheckCircle,
  FileVideo,
} from "lucide-react";

export default function MediaDetail() {
  const { id } = useParams();

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <Link
        to="/dashboard"
        className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Dashboard
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="aspect-video rounded-2xl bg-gradient-to-br from-secondary to-card border border-border overflow-hidden relative group">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <FileVideo className="w-16 h-16 text-[#00d9ff] mx-auto mb-4" />
                <p className="text-muted-foreground">Media Preview</p>
                <p className="text-sm text-muted-foreground/60 mt-2">
                  NBA Finals Game 7 Highlights
                </p>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
              <div className="flex gap-3">
                <button className="px-4 py-2 rounded-lg bg-card/50 backdrop-blur-sm hover:bg-card transition-colors">
                  Play
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border">
            <h2 className="text-2xl font-bold mb-4">NBA Finals Game 7 Highlights</h2>
            <p className="text-muted-foreground mb-6">
              Epic highlights from the championship-deciding game featuring incredible plays,
              game-winning shots, and unforgettable moments.
            </p>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-secondary">
                <p className="text-sm text-muted-foreground mb-1">Category</p>
                <p className="font-medium">Video</p>
              </div>
              <div className="p-4 rounded-lg bg-secondary">
                <p className="text-sm text-muted-foreground mb-1">Duration</p>
                <p className="font-medium">5:32</p>
              </div>
              <div className="p-4 rounded-lg bg-secondary">
                <p className="text-sm text-muted-foreground mb-1">File Size</p>
                <p className="font-medium">124.5 MB</p>
              </div>
              <div className="p-4 rounded-lg bg-secondary">
                <p className="text-sm text-muted-foreground mb-1">Resolution</p>
                <p className="font-medium">1920x1080</p>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-gradient-to-br from-[#00ff88]/20 to-card border border-[#00ff88]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#00ff88]/20 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6 text-[#00ff88]" />
              </div>
              <div>
                <h3 className="font-semibold">Protected</h3>
                <p className="text-sm text-muted-foreground">Blockchain Verified</p>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-[#00ff88]" />
                <span>Watermarked</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-[#00ff88]" />
                <span>Hash Verified</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle className="w-4 h-4 text-[#00ff88]" />
                <span>Monitoring Active</span>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-card border border-border space-y-4">
            <h3 className="font-semibold mb-4">Metadata</h3>

            <div className="space-y-3">
              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <Hash className="w-4 h-4" />
                  <span>Hash ID</span>
                </div>
                <p className="text-xs font-mono bg-secondary px-3 py-2 rounded-lg break-all">
                  0xf3b9a8c2d1e5a7b4c6d8e9f0a1b2c3d4
                </p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <User className="w-4 h-4" />
                  <span>Owner</span>
                </div>
                <p className="text-sm">ESPN Sports Network</p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <Clock className="w-4 h-4" />
                  <span>Uploaded</span>
                </div>
                <p className="text-sm">April 20, 2026 at 2:32 PM</p>
              </div>

              <div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Watermark Status</span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-[#00ff88]/20 text-[#00ff88]">
                  <CheckCircle className="w-3 h-3" />
                  Active
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-background font-medium hover:shadow-xl hover:shadow-[#00d9ff]/50 transition-all">
              <Download className="w-5 h-5" />
              Download
            </button>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-secondary hover:bg-secondary/70 transition-colors">
              <Share2 className="w-5 h-5" />
              Share
            </button>
            <button className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#ff3366] text-[#ff3366] hover:bg-[#ff3366]/10 transition-colors">
              <AlertCircle className="w-5 h-5" />
              Report Misuse
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
