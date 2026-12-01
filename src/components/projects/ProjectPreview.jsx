import {
  FileSpreadsheet,
  Clock,
  Receipt,
  ShieldCheck,
  TrendingUp,
  Music2,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';

/**
 * Renders the project's real screenshot when `project.screenshot` is set,
 * or a clean, project-specific interactive UI visual preview otherwise.
 */
export default function ProjectPreview({ project, compact = false }) {
  if (project.screenshot) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#26352C] bg-[#090D0B]">
        <img
          src={project.screenshot}
          alt={project.screenshotAlt || `${project.name} screenshot`}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          loading="lazy"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col justify-between gap-3 overflow-hidden rounded-xl border border-[#26352C] bg-[#090D0B] p-4 ${
        compact ? 'min-h-[215px]' : 'min-h-[260px]'
      }`}
      role="img"
      aria-label={project.screenshotAlt}
    >
      {/* Window chrome */}
      <div className="flex items-center justify-between border-b border-[#26352C] pb-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#26352C]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#26352C]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/70" />
        </div>
        <span className="font-mono text-[11px] text-[#9CA8A0]">{project.slug}.app</span>
      </div>

      {/* Project-specific visual layout */}
      {project.slug === 'invoiceflow' && (
        <div className="space-y-3 py-1">
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-[#26352C] bg-[#111915] p-2.5">
              <p className="font-mono text-[10px] text-[#9CA8A0]">SCHEMA</p>
              <p className="mt-1 text-xs font-bold text-[#F5F7F5]">10 Tables</p>
            </div>
            <div className="rounded-lg border border-[#26352C] bg-[#111915] p-2.5">
              <p className="font-mono text-[10px] text-[#9CA8A0]">CRON</p>
              <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#10B981]">
                <Clock className="h-3 w-3" aria-hidden="true" /> Active
              </p>
            </div>
            <div className="rounded-lg border border-[#26352C] bg-[#111915] p-2.5">
              <p className="font-mono text-[10px] text-[#9CA8A0]">EXPORTS</p>
              <p className="mt-1 flex items-center gap-1 text-xs font-bold text-[#F5F7F5]">
                <FileSpreadsheet className="h-3 w-3 text-[#10B981]" aria-hidden="true" /> PDF / XLS
              </p>
            </div>
          </div>

          <div className="space-y-2 rounded-lg border border-[#26352C] bg-[#151F19] p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-[#F5F7F5]">INV-1042 · Billing Cycle</span>
              <span className="rounded bg-[#10B981]/15 px-2 py-0.5 font-mono text-[10px] text-[#34D399]">
                Paid
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-mono text-[#9CA8A0]">INV-1043 · Reminder Queued</span>
              <span className="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                Nodemailer
              </span>
            </div>
            <div className="flex items-center gap-1.5 pt-1 font-mono text-[10px] text-[#9CA8A0]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
              <span>ACID Tx · Tenant Isolation · CSV Injection Guard</span>
            </div>
          </div>
        </div>
      )}

      {project.slug === 'pos-system' && (
        <div className="space-y-3 py-1">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#26352C] bg-[#111915] px-3 py-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#F5F7F5]">
              <Receipt className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
              POS Checkout Terminal
            </span>
            <span className="rounded border border-[#10B981]/40 bg-[#10B981]/10 px-2 py-0.5 font-mono text-[10px] text-[#34D399]">
              RBAC: Admin / Cashier
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1.5 rounded-lg border border-[#26352C] bg-[#151F19] p-2.5">
              <p className="font-mono text-[10px] text-[#9CA8A0]">CART &amp; STOCK SYNC</p>
              <div className="flex justify-between text-xs text-[#F5F7F5]">
                <span>Item SKU-01</span>
                <span className="font-mono text-[#10B981]">-2 qty</span>
              </div>
              <div className="flex justify-between text-xs text-[#9CA8A0]">
                <span>Item SKU-08</span>
                <span className="font-mono text-[#10B981]">-1 qty</span>
              </div>
            </div>
            <div className="flex flex-col justify-between rounded-lg border border-[#26352C] bg-[#151F19] p-2.5">
              <p className="font-mono text-[10px] text-[#9CA8A0]">RECEIPT PIPELINE</p>
              <div className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[#F5F7F5]">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
                <span>Atomic Tx Commit</span>
              </div>
              <span className="mt-1 font-mono text-[10px] text-[#34D399]">Printable Invoice</span>
            </div>
          </div>
        </div>
      )}

      {project.slug === 'expense-management-system' && (
        <div className="space-y-3 py-1">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#26352C] bg-[#111915] px-3 py-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#F5F7F5]">
              <TrendingUp className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
              Monthly Budget Monitor
            </span>
            <span className="font-mono text-[10px] text-[#10B981]">Laravel Policy Auth</span>
          </div>

          <div className="space-y-2 rounded-lg border border-[#26352C] bg-[#151F19] p-3">
            <div className="flex justify-between text-xs">
              <span className="text-[#9CA8A0]">Budget Limit Progress</span>
              <span className="font-mono text-[#F5F7F5]">Eloquent Aggregations</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#090D0B]">
              <div className="h-full w-2/3 rounded-full bg-[#10B981]" />
            </div>
            <div className="flex justify-between font-mono text-[10px] text-[#9CA8A0]">
              <span>Date-Filtered Reports</span>
              <span className="text-[#34D399]">PHPUnit Verified</span>
            </div>
          </div>
        </div>
      )}

      {project.slug === 'lumora' && (
        <div className="space-y-3 py-1">
          <div className="flex items-center justify-between gap-2 rounded-lg border border-[#26352C] bg-[#111915] px-3 py-2">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-[#F5F7F5]">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
              Mood Recognition Engine
            </span>
            <span className="font-mono text-[10px] text-[#10B981]">Flask REST API</span>
          </div>

          <div className="space-y-2 rounded-lg border border-[#26352C] bg-[#151F19] p-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#9CA8A0]">Facial Emotion + Survey</span>
              <span className="rounded bg-[#10B981]/15 px-2 py-0.5 font-mono text-[10px] text-[#34D399]">
                Mood Matched
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-md border border-[#26352C] bg-[#090D0B] px-2.5 py-2 text-xs text-[#F5F7F5]">
              <Music2 className="h-3.5 w-3.5 shrink-0 text-[#10B981]" aria-hidden="true" />
              <span className="truncate">Spotify Web API Playlist Queue</span>
            </div>
          </div>
        </div>
      )}

      {/* Subtle footer note */}
      <div className="flex items-center justify-between border-t border-[#26352C] pt-2.5 font-mono text-[10px] text-[#9CA8A0]">
        <span>PROJECT {project.id}</span>
        <span className="text-[#10B981]">{project.category}</span>
      </div>
    </div>
  );
}
