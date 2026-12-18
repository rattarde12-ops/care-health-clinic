import {
  Activity,
  AudioWaveform,
  ClipboardCheck,
  Droplets,
  Gauge,
  HeartHandshake,
  HeartPulse,
  RefreshCw,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import type { TreatmentIconKey } from '../data/treatments';

interface TreatmentIconProps {
  name: TreatmentIconKey;
  className?: string;
}

export function TreatmentIcon({ name, className = 'w-5 h-5' }: TreatmentIconProps) {
  switch (name) {
    case 'shield-heart':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'heart-pulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'gauge':
      return <Gauge className={className} aria-hidden="true" />;
    case 'activity':
      return <Activity className={className} aria-hidden="true" />;
    case 'waves':
      return <AudioWaveform className={className} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope className={className} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={className} aria-hidden="true" />;
    case 'clipboard-check':
      return <ClipboardCheck className={className} aria-hidden="true" />;
    case 'refresh-ccw':
      return <RefreshCw className={className} aria-hidden="true" />;
    case 'apple':
      return <HeartHandshake className={className} aria-hidden="true" />;
    default:
      return <HeartPulse className={className} aria-hidden="true" />;
  }
}
