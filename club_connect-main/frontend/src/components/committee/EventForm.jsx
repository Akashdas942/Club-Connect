import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ImagePlus, ChevronLeft, ChevronRight, Check } from "lucide-react";
import { useUIStore } from "../../store/useUIStore.js";
import { T } from "../../theme/tokens.js";

const STEPS = ["Basic Info", "Schedule & Venue", "Rules & Eligibility", "Media & Prizes", "Review"];

const schema = z.object({
  title: z.string().min(4, "Title needs at least 4 characters"),
  category: z.string().min(1, "Pick a category"),
  desc: z.string().min(10, "Add a short description (10+ characters)"),
  date: z.string().min(1, "Pick a date"),
  time: z.string().min(1, "Pick a time"),
  venue: z.string().min(2, "Venue is required"),
  seats: z.coerce.number().min(1, "Capacity must be at least 1"),
  eligibility: z.string().optional(),
  prizes: z.string().optional(),
});

export default function EventForm({ onCreate, onDone }) {
  const step = useUIStore((s) => s.eventFormStep);
  const setStep = useUIStore((s) => s.setEventFormStep);

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onChange",
    defaultValues: { title: "", category: "Hackathons", desc: "", date: "", time: "", venue: "", seats: 60, eligibility: "", prizes: "" },
  });

  const values = watch();

  const stepFields = [
    ["title", "category", "desc"],
    ["date", "time", "venue", "seats"],
    ["eligibility"],
    ["prizes"],
    [],
  ];

  const next = async () => {
    const ok = await trigger(stepFields[step]);
    if (ok) setStep(Math.min(step + 1, STEPS.length - 1));
  };
  const back = () => setStep(Math.max(step - 1, 0));

  const onSubmit = (data) => {
    onCreate(data);
    setStep(0);
    onDone?.();
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/70 overflow-hidden">
      <div className="flex items-center px-6 pt-5">
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium"
                style={{
                  background: i <= step ? T.primary : "#F1F5F9",
                  color: i <= step ? "#fff" : "#94A3B8",
                }}
              >
                {i < step ? <Check size={13} /> : i + 1}
              </div>
              <span className={`text-[11px] whitespace-nowrap ${i === step ? "text-slate-700 font-medium" : "text-slate-400"}`}>
                {s}
              </span>
            </div>
            {i < STEPS.length - 1 && <div className="flex-1 h-px bg-slate-100 mx-1 mb-4" />}
          </React.Fragment>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4 min-h-[280px]">
        {step === 0 && (
          <>
            <Field label="Event title" error={errors.title}>
              <input {...register("title")} placeholder="e.g. HackSomaiya 6.0" className="input" />
            </Field>
            <Field label="Category" error={errors.category}>
              <select {...register("category")} className="input">
                {["Hackathons", "MUN / Debates", "Career & Seminars", "Competitions", "Cultural", "Sports"].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>
            <Field label="Description" error={errors.desc}>
              <textarea {...register("desc")} rows={3} placeholder="What is this event about?" className="input resize-none" />
            </Field>
          </>
        )}

        {step === 1 && (
          <div className="grid grid-cols-2 gap-4">
            <Field label="Date" error={errors.date}>
              <input type="date" {...register("date")} className="input" />
            </Field>
            <Field label="Time" error={errors.time}>
              <input type="time" {...register("time")} className="input" />
            </Field>
            <Field label="Venue" error={errors.venue}>
              <input {...register("venue")} placeholder="e.g. Innovation Lab, Block C" className="input" />
            </Field>
            <Field label="Capacity" error={errors.seats}>
              <input type="number" {...register("seats")} className="input" />
            </Field>
          </div>
        )}

        {step === 2 && (
          <Field label="Eligibility & rules (optional)" error={errors.eligibility}>
            <textarea {...register("eligibility")} rows={5} placeholder="Who can join, team size, restrictions…" className="input resize-none" />
          </Field>
        )}

        {step === 3 && (
          <>
            <div className="border-2 border-dashed border-slate-200 rounded-xl p-8 text-center text-slate-400">
              <ImagePlus size={22} className="mx-auto mb-2" />
              <p className="text-sm">Drag & drop a banner image (3:2 ratio), or click to browse</p>
              <p className="text-xs mt-1">A placeholder banner will be used automatically until you upload one.</p>
            </div>
            <Field label="Prizes (optional)" error={errors.prizes}>
              <input {...register("prizes")} placeholder="e.g. ₹15,000 + goodies for top 3" className="input" />
            </Field>
          </>
        )}

        {step === 4 && (
          <div className="text-sm text-slate-600 space-y-2 bg-slate-50 rounded-xl p-4">
            <p><span className="text-slate-400">Title:</span> {values.title || "—"}</p>
            <p><span className="text-slate-400">Category:</span> {values.category}</p>
            <p><span className="text-slate-400">When:</span> {values.date || "—"} {values.time}</p>
            <p><span className="text-slate-400">Venue:</span> {values.venue || "—"}</p>
            <p><span className="text-slate-400">Capacity:</span> {values.seats}</p>
            <p className="text-xs text-slate-400 pt-2">Saved as a draft — submit for Super Admin approval from My Events.</p>
          </div>
        )}
      </form>

      <div className="px-6 pb-6 flex items-center justify-between">
        <button
          type="button"
          onClick={back}
          disabled={step === 0}
          className="px-4 py-2 rounded-xl text-sm font-medium text-slate-500 disabled:opacity-30 flex items-center gap-1"
        >
          <ChevronLeft size={15} /> Back
        </button>
        {step < STEPS.length - 1 ? (
          <button
            type="button"
            onClick={next}
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-white flex items-center gap-1.5"
            style={{ background: T.primary }}
          >
            Continue <ChevronRight size={15} />
          </button>
        ) : (
          <button
            onClick={handleSubmit(onSubmit)}
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-white flex items-center gap-1.5"
            style={{ background: T.success }}
          >
            <Check size={15} /> Save as draft
          </button>
        )}
      </div>
    </div>
  );
}

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-slate-500 mb-1.5 block">{label}</span>
      {children}
      {error && <span className="text-xs text-danger mt-1 block">{error.message}</span>}
    </label>
  );
}
