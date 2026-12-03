export type ThemeMode = 'warm' | 'nature';

export type ScreenRoute =
  | 'onboarding'
  | 'login'
  | 'register'
  | 'home'
  | 'detail'
  | 'apply'
  | 'messages'
  | 'profile';

export type PetCategory = 'all' | 'cat' | 'dog' | 'small';

export interface ShelterInfo {
  id: string;
  name: string;
  verified: boolean;
  badgeText: string;
  replyRateText: string;
  avatarWarm: string;
  avatarNature: string;
  address: string;
}

export interface Pet {
  id: string;
  name: string;
  species: 'cat' | 'dog' | 'small';
  breed: string;
  gender: 'male' | 'female';
  age: string;
  distance: string;
  cityDistrict: string;
  tags: string[];
  health: {
    vaccinated: boolean;
    neutered: boolean;
    dewormed: boolean;
  };
  story: string;
  coverImage: string;
  gallery: string[];
  shelterId: string;
  featuredInApplication?: boolean;
  status?: 'available' | 'pending' | 'adopted';
}

export interface Appointment {
  id: string;
  title: string;
  subtitle: string;
  timeBadge: string;
  statusText: string;
  isConfirmed: boolean;
  petId: string;
  petName: string;
  petThumb: string;
  shelterId: string;
  location: string;
  notes: string;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'them' | 'system';
  text: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  shelterId: string;
  title: string;
  verified: boolean;
  tag?: string;
  tagVariant?: 'personal' | 'system';
  avatarWarm?: string;
  avatarNature?: string;
  isSystem?: boolean;
  lastMessage: string;
  timeLabel: string;
  unreadCount: number;
  searchKeywords: string;
  petId?: string;
  messages: ChatMessage[];
}

export interface AdoptionApplication {
  id: string;
  petId: string;
  petName: string;
  petThumb: string;
  petBreedAge: string;
  shelterName: string;
  status?: 'pending' | 'reviewing' | 'interview' | 'approved' | 'rejected' | 'adopted';
  statusLabel: string;
  estimateText: string;
  currentStep: 1 | 2 | 3 | 4; // 1: 已提交, 2: 机构初审中, 3: 线下见面, 4: 接TA回家
  applicantName: string;
  applicantPhone: string;
  housingType: string;
  experience: string;
  familyConsent: boolean;
  dailyRoutine: string;
  balconySafe: string;
  monthlyBudget: string;
  emergencyPlan?: string;
  visitSlot: string;
  submittedAt: string;
}

export interface UserProfile {
  id?: string;
  phone?: string;
  email?: string;
  name: string;
  bio: string;
  verified: boolean;
  city: string;
  district?: string;
  theme?: ThemeMode;
  notifyPush?: boolean;
  avatarWarm: string;
  avatarNature: string;
  headerAvatarWarm: string;
  headerAvatarNature: string;
}

export interface BootstrapData {
  user: UserProfile;
  shelters: Record<string, ShelterInfo>;
  pets: Pet[];
  favorites: string[];
  applications: AdoptionApplication[];
  appointments: Appointment[];
  conversations: Conversation[];
  districts: string[];
}

export interface HealthStatus {
  ok: boolean;
  supabaseConfigured: boolean;
  connected: boolean;
  seeded: boolean;
  error?: string;
}
