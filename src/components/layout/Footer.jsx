import { programMetadata } from '../../data/mockData';
import { ShieldCheck, Cpu } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <ShieldCheck size={14} color="var(--gov-emerald-600)" />
        <span>
          <strong>{programMetadata.appName}</strong> — {programMetadata.programFullName}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <span>Data Timestamp: {programMetadata.lastSync}</span>
        <span style={{ opacity: 0.5 }}>|</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <Cpu size={13} /> {programMetadata.version}
        </span>
      </div>
    </footer>
  );
}
