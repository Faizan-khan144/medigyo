import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { MedRecord, Member } from "./types";

type Report = { id: string; text: string; at: number };

type Data = {
  members: Member[];
  meds: MedRecord[];
  activeMemberId: string;
  voice: boolean;
  reports: Report[];
};

const KEY = "medigyo.data.v1";

function uid(): string {
  return Math.random().toString(36).slice(2, 10);
}

function initial(): Data {
  return {
    members: [{ id: "self", name: "Myself", conditions: [] }],
    meds: [],
    activeMemberId: "self",
    voice: true,
    reports: [],
  };
}

function load(): Data {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial();
    const parsed = JSON.parse(raw) as Partial<Data>;
    const base = initial();
    return {
      ...base,
      ...parsed,
      members: parsed.members?.length ? parsed.members : base.members,
      meds: parsed.meds ?? [],
      reports: parsed.reports ?? [],
    };
  } catch {
    return initial();
  }
}

type Store = Data & {
  activeMember: Member | undefined;
  setActiveMember: (id: string) => void;
  addMember: (name: string, conditions: string[]) => void;
  updateMember: (id: string, patch: Partial<Omit<Member, "id">>) => void;
  removeMember: (id: string) => void;
  addMed: (brandId: string, extra?: { expiry?: string; batch?: string }) => void;
  removeMed: (id: string) => void;
  setVoice: (v: boolean) => void;
  addReport: (text: string) => void;
  clearAll: () => void;
  memberMeds: (memberId?: string) => MedRecord[];
  memberBrandIds: (memberId?: string) => string[];
};

const StoreContext = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<Data>(() => load());

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(data));
  }, [data]);

  const value = useMemo<Store>(() => {
    const memberMeds = (memberId?: string) =>
      data.meds.filter((m) => m.memberId === (memberId ?? data.activeMemberId));

    return {
      ...data,
      activeMember: data.members.find((m) => m.id === data.activeMemberId) ?? data.members[0],
      setActiveMember: (id) => setData((d) => ({ ...d, activeMemberId: id })),
      addMember: (name, conditions) =>
        setData((d) => ({
          ...d,
          members: [...d.members, { id: uid(), name, conditions }],
        })),
      updateMember: (id, patch) =>
        setData((d) => ({
          ...d,
          members: d.members.map((m) => (m.id === id ? { ...m, ...patch } : m)),
        })),
      removeMember: (id) =>
        setData((d) => {
          const members = d.members.filter((m) => m.id !== id);
          const fallback = members[0]?.id ?? "self";
          return {
            ...d,
            members: members.length ? members : initial().members,
            meds: d.meds.filter((m) => m.memberId !== id),
            activeMemberId: d.activeMemberId === id ? fallback : d.activeMemberId,
          };
        }),
      addMed: (brandId, extra) =>
        setData((d) => ({
          ...d,
          meds: [
            ...d.meds,
            {
              id: uid(),
              memberId: d.activeMemberId,
              brandId,
              addedAt: Date.now(),
              expiry: extra?.expiry,
              batch: extra?.batch,
            },
          ],
        })),
      removeMed: (id) => setData((d) => ({ ...d, meds: d.meds.filter((m) => m.id !== id) })),
      setVoice: (v) => setData((d) => ({ ...d, voice: v })),
      addReport: (text) =>
        setData((d) => ({ ...d, reports: [{ id: uid(), text, at: Date.now() }, ...d.reports] })),
      clearAll: () => setData(initial()),
      memberMeds,
      memberBrandIds: (memberId) => memberMeds(memberId).map((m) => m.brandId),
    };
  }, [data]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): Store {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
