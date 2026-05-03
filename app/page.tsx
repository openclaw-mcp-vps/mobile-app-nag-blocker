export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="max-w-2xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-16">
        <div className="inline-block bg-[#161b22] border border-[#30363d] rounded-full px-4 py-1 text-sm text-[#58a6ff] mb-6">
          Browser Extension
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">
          Block Mobile App Install Prompts
        </h1>
        <p className="text-lg text-[#8b949e] mb-8">
          Tired of websites hijacking your browser with &ldquo;Open in App&rdquo; banners and
          redirects? NagBlocker silently kills them so you can browse in peace.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors"
        >
          Get NagBlocker — $3/mo
        </a>
        <p className="text-sm text-[#8b949e] mt-3">Cancel anytime. Works on Chrome &amp; Firefox.</p>
      </section>

      {/* Features strip */}
      <section className="grid grid-cols-3 gap-4 mb-16">
        {[
          { icon: "🚫", label: "Blocks install banners" },
          { icon: "🔀", label: "Stops app redirects" },
          { icon: "⚙️", label: "Per-site controls" },
        ].map((f) => (
          <div
            key={f.label}
            className="bg-[#161b22] border border-[#30363d] rounded-lg p-4 text-center"
          >
            <div className="text-2xl mb-2">{f.icon}</div>
            <div className="text-sm text-[#c9d1d9]">{f.label}</div>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-xl p-8 text-center max-w-sm mx-auto">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wide mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$3</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Block all app install prompts",
              "Stop app redirect hijacks",
              "Popup to manage blocked sites",
              "Chrome &amp; Firefox support",
              "Automatic updates",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-[#c9d1d9]">
                <span className="text-[#58a6ff]">✓</span>
                <span dangerouslySetInnerHTML={{ __html: item }} />
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-center"
          >
            Subscribe Now
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section>
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: "Which browsers are supported?",
              a: "NagBlocker works on Chrome, Chromium-based browsers (Edge, Brave), and Firefox.",
            },
            {
              q: "How does it block the prompts?",
              a: "A content script runs on every page and removes known app-install banners and intercepts redirect attempts before they fire.",
            },
            {
              q: "Can I whitelist sites I actually want?",
              a: "Yes. Click the extension icon on any site to toggle blocking on or off for that domain.",
            },
          ].map((item) => (
            <div
              key={item.q}
              className="bg-[#161b22] border border-[#30363d] rounded-lg p-5"
            >
              <div className="font-semibold text-white mb-2">{item.q}</div>
              <div className="text-[#8b949e] text-sm">{item.a}</div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
