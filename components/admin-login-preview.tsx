'use client';

import { ArrowRight, CheckCircle2, LockKeyhole } from 'lucide-react';
import { FormEvent, useState } from 'react';

const adminEmail = 'admin-preview@triva-ai.in';

export function AdminLoginPreview() {
  const [email, setEmail] = useState(adminEmail);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (email.trim().toLowerCase() !== adminEmail) {
      setError('This preview is restricted to the configured founder account.');
      setVerified(false);
      return;
    }
    setError('');
    setVerified(true);
  }

  return (
    <div className="login-panel">
      <div className="login-icon"><LockKeyhole aria-hidden="true" /></div>
      <span className="micro-label">Founder access</span>
      <h1>Sign in to publish.</h1>
      <p>The live version will send a secure one-time code to the approved administrator. No password will be stored by TRIVA AI.</p>
      <form onSubmit={submit} className="login-form">
        <label htmlFor="admin-email">Admin email</label>
        <input id="admin-email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" />
        <button className="primary-button" type="submit">Continue securely <ArrowRight aria-hidden="true" /></button>
      </form>
      {error ? <p className="form-message form-error">{error}</p> : null}
      {verified ? (
        <div className="preview-success">
          <CheckCircle2 aria-hidden="true" />
          <div><strong>Local identity check complete.</strong><span>The production one-time-code step will be connected after you approve this preview.</span></div>
          <a href="/admin">Open author dashboard <ArrowRight aria-hidden="true" /></a>
        </div>
      ) : null}
      <div className="preview-note"><strong>Local preview</strong><span>No email is sent and no account data leaves this device.</span></div>
    </div>
  );
}
