import { useState } from "react";
import { Content } from "./Content.jsx";

const preferenceKey = "hyperparameter-cookie-preference";
function previousPreference() {
  try { return localStorage.getItem(preferenceKey); }
  catch { return null; }
}

export const Cookies = {
  default: function CookiePreferences() {
    const [choice, setChoice] = useState(previousPreference);
    const [settings, setSettings] = useState(false);

    function save(value) {
      try { localStorage.setItem(preferenceKey, value); }
      catch { /* The choice applies for this visit when browser storage is unavailable. */ }
      setChoice(value);
      setSettings(false);
    }

    if (choice && !settings) return <button type="button" className="hp-cookie-open" onClick={() => setSettings(true)}>Cookies</button>;

    return <aside className="hp-cookie-notice" aria-label="Cookie preferences">
      <p><strong>Cookies.</strong> This site remembers your privacy preference. <a href={Content.links.privacy}>Privacy</a>.</p>
      <div className="hp-cookie-actions">
        <button type="button" onClick={() => save("essential")}>Reject optional</button>
        <button type="button" onClick={() => save("optional")}>Accept optional</button>
        <button type="button" aria-expanded={settings} onClick={() => setSettings(value => !value)}>{settings ? "Close settings" : "Manage"}</button>
      </div>
      {settings && <p>Essential storage remembers your choice in this browser. See <a href="/legal/cookies">Cookies and Browser Storage</a> for details.</p>}
    </aside>;
  },
};
