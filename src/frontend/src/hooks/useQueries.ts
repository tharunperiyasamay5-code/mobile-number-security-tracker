import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  Category,
  type PhoneNumber,
  type RegistrationEntry,
  RiskLevel,
  type UserProfile,
} from "../backend.d";
import { useActor } from "./useActor";

export { Category, RiskLevel };
export type { PhoneNumber, RegistrationEntry, UserProfile };

// ── Query Keys ──
export const QUERY_KEYS = {
  phoneNumbers: ["phoneNumbers"],
  entries: (tag: string) => ["entries", tag],
  entriesByRisk: (tag: string, risk: RiskLevel) => ["entriesByRisk", tag, risk],
  userProfile: ["userProfile"],
} as const;

// ── Phone Numbers ──
export function usePhoneNumbers() {
  const { actor, isFetching } = useActor();
  return useQuery<PhoneNumber[]>({
    queryKey: QUERY_KEYS.phoneNumbers,
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPhoneNumbers();
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Entries for a phone ──
export function useEntriesForPhone(tag: string) {
  const { actor, isFetching } = useActor();
  return useQuery<RegistrationEntry[]>({
    queryKey: QUERY_KEYS.entries(tag),
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEntriesForPhone(tag);
    },
    enabled: !!actor && !isFetching && !!tag,
  });
}

// ── User Profile ──
export function useUserProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<UserProfile | null>({
    queryKey: QUERY_KEYS.userProfile,
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !isFetching,
  });
}

// ── Add Phone Number ──
export function useAddPhoneNumber() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ tag, number }: { tag: string; number: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addPhoneNumber(tag, number);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.phoneNumbers });
      toast.success("Phone number added successfully");
    },
    onError: () => {
      toast.error("Failed to add phone number");
    },
  });
}

// ── Delete Phone Number ──
export function useDeletePhoneNumber() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (tag: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.deletePhoneNumber(tag);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.phoneNumbers });
      toast.success("Phone number removed");
    },
    onError: () => {
      toast.error("Failed to remove phone number");
    },
  });
}

// ── Add Registration Entry ──
export function useAddRegistrationEntry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      phoneTag,
      entry,
    }: { phoneTag: string; entry: RegistrationEntry }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addRegistrationEntry(phoneTag, entry);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: QUERY_KEYS.entries(variables.phoneTag),
      });
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.phoneNumbers });
      toast.success("Entry added successfully");
    },
    onError: () => {
      toast.error("Failed to add entry");
    },
  });
}

// ── Save User Profile ──
export function useSaveUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error("Not connected");
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEYS.userProfile });
      toast.success("Safe Folder saved securely");
    },
    onError: () => {
      toast.error("Failed to save profile");
    },
  });
}

// ── Helpers ──
export function hasHighRiskEntries(phone: PhoneNumber): boolean {
  return phone.entries.some(
    (e) =>
      e.riskLevel === RiskLevel.suspicious || e.riskLevel === RiskLevel.malware,
  );
}

export function countHighRiskEntries(phone: PhoneNumber): {
  suspicious: number;
  malware: number;
} {
  return phone.entries.reduce(
    (acc, e) => {
      if (e.riskLevel === RiskLevel.suspicious) acc.suspicious++;
      if (e.riskLevel === RiskLevel.malware) acc.malware++;
      return acc;
    },
    { suspicious: 0, malware: 0 },
  );
}

export function formatEntryDate(date: bigint): string {
  try {
    return new Date(Number(date / 1_000_000n)).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "Unknown date";
  }
}

export const CATEGORY_LABELS: Record<Category, string> = {
  [Category.banking]: "Banking",
  [Category.email]: "Email",
  [Category.shopping]: "Shopping",
  [Category.socialMedia]: "Social Media",
  [Category.other]: "Other",
  [Category.unknown_]: "Unknown",
};

export const RISK_LABELS: Record<RiskLevel, string> = {
  [RiskLevel.safe]: "Safe",
  [RiskLevel.suspicious]: "Suspicious",
  [RiskLevel.malware]: "Malware",
};
