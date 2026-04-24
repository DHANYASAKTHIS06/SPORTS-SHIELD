import { useState } from "react";
import { ShieldCheck, ShieldAlert, Upload, Hash, CheckCircle, XCircle, User, Clock } from "lucide-react";

export default function VerifyMedia() {
  const [verificationMethod, setVerificationMethod] = useState<"upload" | "hash">("upload");
  const [hashInput, setHashInput] = useState("");
  const [verificationResult, setVerificationResult] = useState<"idle" | "verifying" | "authentic" | "tampered">("idle");

  const handleVerify = () => {
    setVerificationResult("verifying");
    setTimeout(() => {
      setVerificationResult(Math.random() > 0.3 ? "authentic" : "tampered");
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">Verify Media</h1>
        <p className="text-muted-foreground">
          Check the authenticity and ownership of digital sports media
        </p>
      </div>

      <div className="flex gap-4 p-2 bg-secondary rounded-lg">
        <button
          onClick={() => setVerificationMethod("upload")}
          className={`flex-1 px-4 py-3 rounded-md transition-all ${
            verificationMethod === "upload"
              ? "bg-card shadow-lg"
              : "hover:bg-card/50"
          }`}
        >
          <Upload className="w-5 h-5 mx-auto mb-1" />
          <span className="text-sm">Upload File</span>
        </button>
        <button
          onClick={() => setVerificationMethod("hash")}
          className={`flex-1 px-4 py-3 rounded-md transition-all ${
            verificationMethod === "hash"
              ? "bg-card shadow-lg"
              : "hover:bg-card/50"
          }`}
        >
          <Hash className="w-5 h-5 mx-auto mb-1" />
          <span className="text-sm">Enter Hash ID</span>
        </button>
      </div>

      {verificationResult === "idle" || verificationResult === "verifying" ? (
        <div className="p-8 rounded-2xl bg-card border border-border">
          {verificationMethod === "upload" ? (
            <div className="p-8 rounded-xl border-2 border-dashed border-border hover:border-[#00d9ff] transition-colors bg-secondary/30 cursor-pointer mb-6">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#00d9ff]/20 mb-4">
                  <Upload className="w-8 h-8 text-[#00d9ff]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Upload Media to Verify</h3>
                <p className="text-sm text-muted-foreground">
                  Drop file here or click to browse
                </p>
              </div>
            </div>
          ) : (
            <div className="mb-6">
              <label className="block mb-2 text-sm text-muted-foreground">Hash ID</label>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={hashInput}
                  onChange={(e) => setHashInput(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-secondary border border-border rounded-lg focus:outline-none focus:border-[#00d9ff] transition-colors font-mono"
                  placeholder="0xabcdef123456..."
                />
              </div>
            </div>
          )}

          <button
            onClick={handleVerify}
            disabled={verificationResult === "verifying"}
            className="w-full py-4 rounded-lg bg-gradient-to-r from-[#00d9ff] to-[#00ff88] text-background font-medium hover:shadow-xl hover:shadow-[#00d9ff]/50 transition-all disabled:opacity-50"
          >
            {verificationResult === "verifying" ? (
              <span className="flex items-center justify-center gap-2">
                <div className="w-5 h-5 border-2 border-background border-t-transparent rounded-full animate-spin" />
                Verifying...
              </span>
            ) : (
              "Verify Media"
            )}
          </button>
        </div>
      ) : (
        <div
          className={`p-8 rounded-2xl border-2 ${
            verificationResult === "authentic"
              ? "bg-gradient-to-br from-[#00ff88]/20 to-card border-[#00ff88]"
              : "bg-gradient-to-br from-[#ff3366]/20 to-card border-[#ff3366]"
          }`}
        >
          <div className="text-center mb-8">
            <div
              className={`inline-flex items-center justify-center w-20 h-20 rounded-full mb-4 ${
                verificationResult === "authentic" ? "bg-[#00ff88]/20" : "bg-[#ff3366]/20"
              }`}
            >
              {verificationResult === "authentic" ? (
                <ShieldCheck className="w-10 h-10 text-[#00ff88]" />
              ) : (
                <ShieldAlert className="w-10 h-10 text-[#ff3366]" />
              )}
            </div>
            <h2 className="text-3xl font-bold mb-2">
              {verificationResult === "authentic" ? "Authentic Media" : "Tampered Media Detected"}
            </h2>
            <p className="text-muted-foreground">
              {verificationResult === "authentic"
                ? "This media is verified and protected by SportShield"
                : "This media has been altered or is not registered"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Hash className="w-4 h-4 text-[#00d9ff]" />
                <span className="text-sm text-muted-foreground">Hash ID</span>
              </div>
              <p className="font-mono text-sm">0xf3b9a8c2d1e5...</p>
            </div>

            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="flex items-center gap-2 mb-2">
                <User className="w-4 h-4 text-[#00d9ff]" />
                <span className="text-sm text-muted-foreground">Owner</span>
              </div>
              <p className="text-sm">ESPN Sports Network</p>
            </div>

            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="flex items-center gap-2 mb-2">
                <Clock className="w-4 h-4 text-[#00d9ff]" />
                <span className="text-sm text-muted-foreground">Timestamp</span>
              </div>
              <p className="text-sm">2026-04-20 14:32:18 UTC</p>
            </div>

            <div className="p-4 rounded-lg bg-card border border-border">
              <div className="flex items-center gap-2 mb-2">
                {verificationResult === "authentic" ? (
                  <CheckCircle className="w-4 h-4 text-[#00ff88]" />
                ) : (
                  <XCircle className="w-4 h-4 text-[#ff3366]" />
                )}
                <span className="text-sm text-muted-foreground">Status</span>
              </div>
              <p className="text-sm font-medium">
                {verificationResult === "authentic" ? "Verified" : "Not Verified"}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setVerificationResult("idle");
              setHashInput("");
            }}
            className="w-full py-3 rounded-lg bg-secondary hover:bg-secondary/70 transition-colors"
          >
            Verify Another File
          </button>
        </div>
      )}
    </div>
  );
}
