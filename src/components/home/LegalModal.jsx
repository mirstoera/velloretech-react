import { useSyncExternalStore } from 'react';
import legalContents from '../../data/legalContents';
import { closeLegal, getSnapshot, subscribe } from '../../data/legalStore';

// React port of the inline openLegalModal()/closeLegalModal() logic from the original index.html.
export default function LegalModal() {
  const type = useSyncExternalStore(subscribe, getSnapshot);
  const data = legalContents[type] || legalContents.privacy;

  return (
    <div
      id="legalModal"
      className="legal-modal-overlay"
      style={{ display: type ? 'flex' : 'none', position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 99999, backdropFilter: 'blur(6px)', alignItems: 'center', justifyContent: 'center', padding: '20px' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="legalModalTitle"
      onClick={(e) => { if (e.target.id === 'legalModal') closeLegal(); }}
    >
      <div className="legal-modal-card" style={{ background: '#FFFFFF', maxWidth: '680px', width: '100%', maxHeight: '85vh', borderRadius: '18px', padding: '32px', overflowY: 'auto', boxShadow: '0 24px 60px rgba(0,0,0,0.3)', position: 'relative' }}>
        <button type="button" onClick={closeLegal} style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem', color: '#86868B' }} aria-label="Close modal">&times;</button>
        <h3 id="legalModalTitle" style={{ fontSize: '1.4rem', fontWeight: 800, color: '#1D1D1F', marginBottom: '14px' }}>{data.title}</h3>
        <div id="legalModalBody" style={{ fontSize: '0.92rem', color: '#424245', lineHeight: 1.7 }} dangerouslySetInnerHTML={{ __html: data.html }} />
        <div style={{ marginTop: '24px', textAlign: 'right' }}>
          <button type="button" className="btn btn-primary" onClick={closeLegal} style={{ padding: '8px 20px', fontSize: '0.88rem' }}>Close</button>
        </div>
      </div>
    </div>
  );
}
