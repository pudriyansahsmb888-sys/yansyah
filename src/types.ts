export interface PersonDetails {
  name: string;
  fullName: string;
  childNumber: string;
  fatherName: string;
  motherName: string;
  instagram?: string;
  avatar?: string;
}

export interface EventDetail {
  title: string;
  dateStr: string;
  timeStr: string;
  isoDateTime: string; // for calendar & countdown: e.g. "2026-08-27T09:00:00+07:00"
  locationName: string;
  address: string;
}

export interface BankAccount {
  id: string;
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  qrCodeUrl?: string;
  iconName: 'bank' | 'wallet' | 'gift';
}

export interface GuestWish {
  id: string;
  name: string;
  attendance: 'hadir' | 'ragu' | 'tidak';
  guestCount: number;
  message: string;
  createdAt: string;
  likes: number;
}

export interface VercelStep {
  stepNumber: number;
  title: string;
  summary: string;
  codeSnippet?: string;
  details: string[];
}
