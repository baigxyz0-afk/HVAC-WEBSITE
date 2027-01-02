/**
 * LeadSmart lead form (HVAC) — added 2027-01-02 after LeadSmart support
 * enabled forms on the account. Use a separate form per service, alongside
 * the tracking number. Keep attribution unchanged.
 */
export function LeadSmartHeadCode() {
  // Exact LeadSmart head code, server-rendered so document.write runs
  // during page parsing as the embed expects.
  return (
    <script
      dangerouslySetInnerHTML={{
        __html: `var po_host=(("https:"==document.location.protocol)?"https://":"http://");document.write(unescape("%3Cscript src='"+po_host+"leads.leadsmartinc.com/js/embed/embed.js?apikey=8a982b9fc74db2f93fd5f65045f5a1e370ca59ff&affiliate_source=muhgfds1&buttons=btn-success' type='text/javascript'%3E%3C/script%3E"));`,
      }}
    />
  );
}

export function LeadSmartFormButton({ className = "" }: { className?: string }) {
  return (
    <a
      href="//leads.leadsmartinc.com/?api_key=8a982b9fc74db2f93fd5f65045f5a1e370ca59ff&affiliate_source=muhgfds1&category=8&funnel=3&buttons=btn-success&step=1"
      className={`polyares-quote-button btn btn-success btn-large ${className}`}
    >
      Get a Free Estimate
    </a>
  );
}
