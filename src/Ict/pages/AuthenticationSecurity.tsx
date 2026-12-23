
import { useState } from "react";
import {
  LockKeyhole,
  ShieldCheck,
  KeyRound,
  Smartphone,
  Clock,
  AlertTriangle,
  Save,
  Eye,
} from "lucide-react";

import IctPageHeader from "../components/IctPageHeader";
import "../styles/IctAuthentication.scss";

export default function AuthenticationSecurity() {
  const [settings, setSettings] = useState({
    minimumPasswordLength: "12",
    requireUppercase: true,
    requireNumbers: true,
    requireSymbols: true,
    mfaForAdministrators: true,
    mfaForStaff: false,
    maxLoginAttempts: "5",
    lockoutDuration: "15",
    sessionTimeout: "15",
    requirePasswordChange: false,
  });

  const [saved, setSaved] = useState(false);

  const updateSetting = (key: string, value: string | boolean) => {
    setSettings((current) => ({
      ...current,
      [key]: value,
    }));
    setSaved(false);
  };

  const saveSettings = () => {
    setSaved(true);
  };

  return (
    <div className="ict-authentication">
      <IctPageHeader
        eyebrow="SECURITY & COMPLIANCE"
        title="Authentication Security"
        description="Configure account authentication policies, password requirements and session protection standards."
      />

      <div className="ict-auth-demo-notice">
        <ShieldCheck size={19} />
        <div>
          <strong>Configuration demonstration</strong>
          <span>
            These settings are temporary frontend values. They do not
            change actual authentication behaviour on the server.
          </span>
        </div>
      </div>

      <section className="ict-auth-overview">
        <div className="ict-auth-overview-card">
          <div className="ict-auth-icon green">
            <LockKeyhole size={20} />
          </div>
          <div>
            <span>Password Protection</span>
            <strong>Configured</strong>
          </div>
        </div>

        <div className="ict-auth-overview-card">
          <div className="ict-auth-icon orange">
            <Smartphone size={20} />
          </div>
          <div>
            <span>Multi-Factor Authentication</span>
            <strong>Policy Setup</strong>
          </div>
        </div>

        <div className="ict-auth-overview-card">
          <div className="ict-auth-icon blue">
            <Clock size={20} />
          </div>
          <div>
            <span>Session Protection</span>
            <strong>Configured</strong>
          </div>
        </div>
      </section>

      <div className="ict-auth-grid">
        <section className="ict-auth-panel">
          <div className="ict-auth-panel-heading">
            <div className="ict-auth-panel-icon">
              <KeyRound size={19} />
            </div>
            <div>
              <h3>Password Policy</h3>
              <p>Define minimum password security requirements.</p>
            </div>
          </div>

          <div className="ict-auth-field">
            <label htmlFor="minimumPasswordLength">
              Minimum Password Length
            </label>
            <select
              id="minimumPasswordLength"
              value={settings.minimumPasswordLength}
              onChange={(event) =>
                updateSetting("minimumPasswordLength", event.target.value)
              }
            >
              <option value="8">8 Characters</option>
              <option value="10">10 Characters</option>
              <option value="12">12 Characters</option>
              <option value="14">14 Characters</option>
              <option value="16">16 Characters</option>
            </select>
          </div>

          <div className="ict-auth-toggle-row">
            <div>
              <strong>Require Uppercase Letters</strong>
              <span>At least one capital letter.</span>
            </div>
            <input
              type="checkbox"
              checked={settings.requireUppercase}
              onChange={(event) =>
                updateSetting("requireUppercase", event.target.checked)
              }
            />
          </div>

          <div className="ict-auth-toggle-row">
            <div>
              <strong>Require Numbers</strong>
              <span>At least one numeric character.</span>
            </div>
            <input
              type="checkbox"
              checked={settings.requireNumbers}
              onChange={(event) =>
                updateSetting("requireNumbers", event.target.checked)
              }
            />
          </div>

          <div className="ict-auth-toggle-row">
            <div>
              <strong>Require Special Characters</strong>
              <span>At least one symbol in the password.</span>
            </div>
            <input
              type="checkbox"
              checked={settings.requireSymbols}
              onChange={(event) =>
                updateSetting("requireSymbols", event.target.checked)
              }
            />
          </div>

          <div className="ict-auth-toggle-row">
            <div>
              <strong>Require Password Change</strong>
              <span>Require a password change at the next sign-in.</span>
            </div>
            <input
              type="checkbox"
              checked={settings.requirePasswordChange}
              onChange={(event) =>
                updateSetting("requirePasswordChange", event.target.checked)
              }
            />
          </div>
        </section>

        <section className="ict-auth-panel">
          <div className="ict-auth-panel-heading">
            <div className="ict-auth-panel-icon">
              <Smartphone size={19} />
            </div>
            <div>
              <h3>Multi-Factor Authentication</h3>
              <p>Set additional verification requirements.</p>
            </div>
          </div>

          <div className="ict-auth-information">
            <ShieldCheck size={19} />
            <p>
              MFA adds an additional verification step beyond a password.
              It helps protect accounts when passwords are compromised.
            </p>
          </div>

          <div className="ict-auth-toggle-row">
            <div>
              <strong>Require MFA for Administrators</strong>
              <span>Apply additional verification to administrator accounts.</span>
            </div>
            <input
              type="checkbox"
              checked={settings.mfaForAdministrators}
              onChange={(event) =>
                updateSetting("mfaForAdministrators", event.target.checked)
              }
            />
          </div>

          <div className="ict-auth-toggle-row">
            <div>
              <strong>Require MFA for Staff</strong>
              <span>Apply additional verification to staff accounts.</span>
            </div>
            <input
              type="checkbox"
              checked={settings.mfaForStaff}
              onChange={(event) =>
                updateSetting("mfaForStaff", event.target.checked)
              }
            />
          </div>

          <div className="ict-auth-recommendation">
            <strong>Security recommendation</strong>
            <p>
              Require MFA for privileged accounts and use secure,
              phishing-resistant authentication methods wherever practical.
            </p>
          </div>
        </section>

        <section className="ict-auth-panel">
          <div className="ict-auth-panel-heading">
            <div className="ict-auth-panel-icon">
              <AlertTriangle size={19} />
            </div>
            <div>
              <h3>Login Protection</h3>
              <p>Control repeated unsuccessful login attempts.</p>
            </div>
          </div>

          <div className="ict-auth-field">
            <label htmlFor="maxLoginAttempts">
              Maximum Failed Login Attempts
            </label>
            <select
              id="maxLoginAttempts"
              value={settings.maxLoginAttempts}
              onChange={(event) =>
                updateSetting("maxLoginAttempts", event.target.value)
              }
            >
              <option value="3">3 Attempts</option>
              <option value="5">5 Attempts</option>
              <option value="7">7 Attempts</option>
              <option value="10">10 Attempts</option>
            </select>
          </div>

          <div className="ict-auth-field">
            <label htmlFor="lockoutDuration">
              Lockout Duration
            </label>
            <select
              id="lockoutDuration"
              value={settings.lockoutDuration}
              onChange={(event) =>
                updateSetting("lockoutDuration", event.target.value)
              }
            >
              <option value="5">5 Minutes</option>
              <option value="15">15 Minutes</option>
              <option value="30">30 Minutes</option>
              <option value="60">60 Minutes</option>
            </select>
          </div>

          <div className="ict-auth-information warning">
            <AlertTriangle size={18} />
            <p>
              Production login protection should use rate limiting,
              progressive delays and monitoring to prevent brute-force
              attacks without unnecessarily locking out legitimate users.
            </p>
          </div>
        </section>

        <section className="ict-auth-panel">
          <div className="ict-auth-panel-heading">
            <div className="ict-auth-panel-icon">
              <Clock size={19} />
            </div>
            <div>
              <h3>Session Security</h3>
              <p>Manage how long authenticated sessions remain active.</p>
            </div>
          </div>

          <div className="ict-auth-field">
            <label htmlFor="sessionTimeout">
              Inactivity Session Timeout
            </label>
            <select
              id="sessionTimeout"
              value={settings.sessionTimeout}
              onChange={(event) =>
                updateSetting("sessionTimeout", event.target.value)
              }
            >
              <option value="5">5 Minutes</option>
              <option value="10">10 Minutes</option>
              <option value="15">15 Minutes</option>
              <option value="20">20 Minutes</option>
              <option value="30">30 Minutes</option>
            </select>
          </div>

          <div className="ict-auth-information">
            <Eye size={18} />
            <p>
              Production sessions should expire securely on the server.
              Session identifiers should be protected using secure,
              HttpOnly and SameSite cookie settings.
            </p>
          </div>
        </section>
      </div>

      <div className="ict-auth-save-bar">
        <div>
          <strong>Authentication Policy</strong>
          <span>Review the configuration before saving.</span>
        </div>

        <button onClick={saveSettings}>
          <Save size={16} />
          Save Configuration
        </button>
      </div>

      {saved && (
        <div className="ict-auth-saved-message">
          <ShieldCheck size={17} />
          Demonstration settings saved locally for this page session.
        </div>
      )}
    </div>
  );
}
