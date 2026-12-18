import { AlertTriangle } from 'lucide-react';

interface EmergencyNoticeProps {
  className?: string;
}

export function EmergencyNotice({ className = '' }: EmergencyNoticeProps) {
  return (
    <aside
      role="note"
      aria-label="Medical emergency notice"
      className={`rounded-xl border border-amber-300/80 bg-amber-50/80 px-5 py-4 text-[#243447] ${className}`}
    >
      <div className="flex items-start gap-3.5">
        <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#102B46]">Emergency Medical Notice</p>
          <p className="text-sm leading-relaxed text-[#243447]">
            If you experience severe chest pain, sudden breathlessness, fainting, or other
            potentially life-threatening symptoms, seek emergency medical care immediately. Do not
            wait for an online appointment.
          </p>
        </div>
      </div>
    </aside>
  );
}
