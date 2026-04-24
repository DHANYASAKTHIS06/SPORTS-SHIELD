import { useState } from "react";
import { Upload, FileVideo, FileImage, CheckCircle, Hash } from "lucide-react";

export default function UploadMedia() {
  const [formData, setFormData] = useState({
    title: "",
    category: "video",
    owner: "",
  });
  const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "success">("idle");
  const [generatedHash, setGeneratedHash] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUploadStatus("uploading");
    setTimeout(() => {
      const hash = "0x" + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
      setGeneratedHash(hash);
      setUploadStatus("success");
    }, 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Upload Media</h1>
        <p className="text-muted-foreground">
          Protect your digital sports media with blockchain security
        </p>
      </div>

      {uploadStatus === "success" ? (
        <div className="p-8 rounded-2xl bg-gradient-to-br from-[#00ff88]/20 to-card border border-[#00ff88]">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#00ff88]/20 mb-4">
              <CheckCircle className="w-8 h-8 text-[#00ff88]" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Media Protected Successfully!</h2>
            <p className="text-muted-foreground mb-6">
              Your media has been watermarked and stored on the blockchain
            </p>
            <div className="p-4 rounded-lg bg-secondary border border-border mb-6">
              <div className="flex items-center gap-3 justify-center">
                <Hash className="w-5 h-5 text-[#00d9ff]" />
                <p className="font-mono text-sm">{generatedHash}</p>
              </div>
            </div>
            <button
              onClick={() => {
                setUploadStatus("idle");
                setFormData({ title: "", category: "video", owner: "" });
                setGeneratedHash("");
              }}
              className="px-6 py-3 rounded-lg bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-background font-medium hover:shadow-xl hover:shadow-[#00d9ff]/50 transition-all"
            >
              Upload Another File
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="lg:col-span-2">
            <div className="p-8 rounded-2xl border-2 border-dashed border-border hover:border-[#00d9ff] transition-colors bg-secondary/30 cursor-pointer group">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#00d9ff]/20 mb-4 group-hover:scale-110 transition-transform">
                  <Upload className="w-8 h-8 text-[#00d9ff]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Drag & Drop Media Files</h3>
                <p className="text-muted-foreground mb-4">or click to browse</p>
                <p className="text-sm text-muted-foreground">
                  Supports: MP4, MOV, AVI, JPG, PNG (Max 500MB)
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 p-6 rounded-2xl bg-card border border-border">
            <h2 className="text-xl font-bold mb-6">Media Information</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block mb-2 text-sm text-muted-foreground">Title</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-[#00d9ff] transition-colors"
                  placeholder="e.g., NBA Finals Game 7 Highlights"
                  required
                />
              </div>

              <div>
                <label className="block mb-2 text-sm text-muted-foreground">Category</label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, category: "video" })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.category === "video"
                        ? "border-[#00d9ff] bg-[#00d9ff]/10"
                        : "border-border hover:border-[#00d9ff]/50"
                    }`}
                  >
                    <FileVideo className="w-6 h-6 mx-auto mb-2 text-[#00d9ff]" />
                    <span className="block text-sm">Video</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, category: "image" })}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      formData.category === "image"
                        ? "border-[#00ff88] bg-[#00ff88]/10"
                        : "border-border hover:border-[#00ff88]/50"
                    }`}
                  >
                    <FileImage className="w-6 h-6 mx-auto mb-2 text-[#00ff88]" />
                    <span className="block text-sm">Image</span>
                  </button>
                </div>
              </div>

              <div>
                <label className="block mb-2 text-sm text-muted-foreground">Owner Name</label>
                <input
                  type="text"
                  value={formData.owner}
                  onChange={(e) => setFormData({ ...formData, owner: e.target.value })}
                  className="w-full px-4 py-3 bg-secondary border border-border rounded-lg focus:outline-none focus:border-[#00d9ff] transition-colors"
                  placeholder="e.g., ESPN Sports Network"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={uploadStatus === "uploading"}
                className="w-full py-4 rounded-lg bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-background font-medium hover:shadow-xl hover:shadow-[#00d9ff]/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {uploadStatus === "uploading" ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                    Processing...
                  </span>
                ) : (
                  "Generate Secure Hash & Watermark"
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
