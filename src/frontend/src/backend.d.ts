import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface PhoneNumber {
    tag: string;
    entries: Array<RegistrationEntry>;
    number: string;
}
export type Time = bigint;
export interface RegistrationEntry {
    serviceName: string;
    date: Time;
    notes: string;
    category: Category;
    riskLevel: RiskLevel;
}
export interface UserProfile {
    primaryPhoneNumber: string;
    name: string;
    notes: string;
}
export enum Category {
    other = "other",
    banking = "banking",
    email = "email",
    shopping = "shopping",
    socialMedia = "socialMedia",
    unknown_ = "unknown"
}
export enum RiskLevel {
    safe = "safe",
    suspicious = "suspicious",
    malware = "malware"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addPhoneNumber(tag: string, number: string): Promise<void>;
    addRegistrationEntry(phoneTag: string, entry: RegistrationEntry): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deletePhoneNumber(tag: string): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getEntriesByRisk(tag: string, riskLevel: RiskLevel): Promise<Array<RegistrationEntry>>;
    getEntriesForPhone(tag: string): Promise<Array<RegistrationEntry>>;
    getPhoneNumbers(): Promise<Array<PhoneNumber>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
