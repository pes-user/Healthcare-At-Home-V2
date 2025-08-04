
export enum Role {
  PATIENT = 'PATIENT',
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  ADMIN = 'ADMIN',
}

export enum BookingStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  ACCEPTED = 'ACCEPTED',
  CANCELLED = 'CANCELLED',
  COMPLETED = 'COMPLETED',
}

export enum ApplicationStatus {
  REVIEWED = 'REVIEWED',
  SHORTLISTED = 'SHORTLISTED',
  REJECTED = 'REJECTED',
  HIRED = 'HIRED',
  SUBMITTED = 'SUBMITTED',
}

export interface User {
  id: string;
  email: string;
  fullName: string;
  role: Role;
  createdAt: string;
}

export interface ProviderProfile {
  userId: string;
  specialty: string;
  bio: string;
  rating: number;
  hourlyRate?: number;
  imageUrl: string;
}

export interface Provider extends User {
  profile: ProviderProfile;
}

export interface CarePlan {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price: number;
}

export interface AvailabilitySlot {
  id: string;
  providerId: string;
  startTime: string;
  endTime: string;
  isBooked: boolean;
}

export interface Booking {
  id: string;
  patientId: string;
  patient?: User;
  providerId: string;
  provider?: Provider;
  slotId: string;
  slot?: AvailabilitySlot;
  planId: string;
  plan?: CarePlan;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
}

export interface JobApplication {
  id: string;
  name: string;
  email: string;
  phone: string;
  roleApplied: Role.DOCTOR | Role.NURSE;
  specialty: string;
  experience: string;
  coverNote: string;
  resumePath: string; //
  status: ApplicationStatus;
  submittedAt: string;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}
