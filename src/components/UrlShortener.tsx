import { useState } from "react";
import { Link, Loader2, Check, Copy } from "lucide-react";

const API_BASE = "http://localhost:8080";

const UrlShortener = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const handleShorten = async () => {
    if (!url.trim()) return;

    setLoading(true);
    setError("");
    setShortUrl("");

    try {
      const res = await fetch(`${API_BASE}/api/v1/url/shorten`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.trim() }),
      });

      if (!res.ok) throw new Error("Failed to shorten URL");

      const data = await res.json();
      setShortUrl(data.short_url);
    } catch {
      setError("Could not shorten this URL. Please check it and try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleShorten();
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="w-full max-w-2xl space-y-3 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Link className="h-7 w-7 text-primary" />
          <h1 className="text-3xl font-semibold text-foreground tracking-tight">
            URL Shortener
          </h1>
        </div>
        <p className="text-muted-foreground text-base">
          Paste a long URL and get a short, shareable link instantly.
        </p>

        {/* Input Card */}
        <div className="mt-8 rounded-xl border border-border bg-card p-2 shadow-sm">
          <div className="flex flex-col sm:flex-row gap-2">
            <input
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="https://your-long-url.com/..."
              className="flex-1 rounded-lg bg-background px-4 py-3 text-sm font-medium text-foreground placeholder:text-muted-foreground outline-none ring-ring focus:ring-2 transition-shadow duration-150"
            />
            <button
              onClick={handleShorten}
              disabled={loading || !url.trim()}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all duration-150 hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                "Shorten"
              )}
            </button>
          </div>
        </div>

        {/* Error */}
        {error && (
          <p className="text-sm text-destructive animate-in fade-in duration-150">
            {error}
          </p>
        )}

        {/* Result */}
        {shortUrl && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-border bg-card p-4 shadow-sm animate-in slide-in-from-bottom-2 fade-in duration-200">
            <a
              href={shortUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate text-sm font-medium text-accent underline underline-offset-2"
            >
              {shortUrl}
            </a>
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition-all duration-150 hover:bg-muted shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-accent" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UrlShortener;
