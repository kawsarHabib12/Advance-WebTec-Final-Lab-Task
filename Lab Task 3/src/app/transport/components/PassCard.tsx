import { FEE_PER_MONTH } from "../validate";

export interface PassData {
  fullName: string;
  studentId: string;
  email: string;
  mobile: string;
  route: string;
  pickupSlot: string;
  months: number;
}

interface PassCardProps {
  data: PassData;
  onReset: () => void;
}

export default function PassCard({ data, onReset }: PassCardProps) {
  const totalFee = data.months * FEE_PER_MONTH;

  return (
    <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white/95 shadow-2xl ring-1 ring-white/20 backdrop-blur-md">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 px-6 py-5 text-white">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-200" />
          Application Confirmed
        </span>
        <h2 className="mt-2 text-2xl font-bold tracking-tight">
          AIUB Transport Pass
        </h2>
      </div>

      <div className="p-6">
        <div className="space-y-3 border-b border-dashed border-slate-200 pb-5 text-sm">
          <div className="flex items-center justify-between gap-4">
            <span className="font-medium text-slate-500">Full Name</span>
            <span className="font-semibold text-slate-900">{data.fullName}</span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-medium text-slate-500">Student ID</span>
            <span className="font-mono font-semibold text-slate-900">
              {data.studentId}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-medium text-slate-500">Route</span>
            <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-700">
              {data.route}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-medium text-slate-500">Pickup Slot</span>
            <span className="font-semibold text-slate-900">
              {data.pickupSlot}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-medium text-slate-500">Duration</span>
            <span className="font-semibold text-slate-900">
              {data.months} {data.months === 1 ? "month" : "months"}
            </span>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between rounded-xl bg-emerald-50/80 px-4 py-3 ring-1 ring-emerald-200/70">
          <span className="text-sm font-semibold text-emerald-800">
            Total Fee
          </span>
          <span className="text-2xl font-bold text-emerald-700">
            {totalFee} Tk
          </span>
        </div>

        <button
          type="button"
          onClick={onReset}
          className="mt-6 w-full cursor-pointer rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 transition-all duration-150 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-sky-500 hover:shadow-xl"
        >
          Apply again
        </button>
      </div>
    </div>
  );
}
