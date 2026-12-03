import type {
  AdoptionApplication,
  Appointment,
  ChatMessage,
  Conversation,
  Pet,
  ShelterInfo,
  ThemeMode,
  UserProfile,
} from '../src/types.ts';

export interface DbUserRow {
  id: string;
  phone: string | null;
  email: string | null;
  password_hash?: string | null;
  name: string;
  bio: string;
  verified: boolean;
  city: string;
  district: string;
  theme: ThemeMode;
  notify_push: boolean;
  avatar_warm: string;
  avatar_nature: string;
  header_avatar_warm: string;
  header_avatar_nature: string;
}

export interface DbShelterRow {
  id: string;
  name: string;
  verified: boolean;
  badge_text: string;
  reply_rate_text: string;
  avatar_warm: string;
  avatar_nature: string;
  address: string;
}

export interface DbPetRow {
  id: string;
  name: string;
  species: 'cat' | 'dog' | 'small';
  breed: string;
  gender: 'male' | 'female';
  age: string;
  distance: string;
  city_district: string;
  tags: string[];
  health_vaccinated: boolean;
  health_neutered: boolean;
  health_dewormed: boolean;
  story: string;
  cover_image: string;
  gallery: string[];
  shelter_id: string;
  featured_in_application: boolean;
  status: 'available' | 'pending' | 'adopted';
}

export interface DbApplicationRow {
  id: string;
  user_id: string;
  pet_id: string;
  pet_name: string;
  pet_thumb: string;
  pet_breed_age: string;
  shelter_name: string;
  status: 'pending' | 'reviewing' | 'interview' | 'approved' | 'rejected' | 'adopted';
  status_label: string;
  estimate_text: string;
  current_step: 1 | 2 | 3 | 4;
  applicant_name: string;
  applicant_phone: string;
  housing_type: string;
  experience: string;
  family_consent: boolean;
  daily_routine: string;
  balcony_safe: string;
  monthly_budget: string;
  emergency_plan: string;
  visit_slot: string;
  submitted_at: string;
}

export interface DbAppointmentRow {
  id: string;
  user_id: string;
  title: string;
  subtitle: string;
  time_badge: string;
  status_text: string;
  is_confirmed: boolean;
  pet_id: string;
  pet_name: string;
  pet_thumb: string;
  shelter_id: string;
  location: string;
  notes: string;
}

export interface DbConversationRow {
  id: string;
  user_id: string;
  shelter_id: string;
  title: string;
  verified: boolean;
  tag: string | null;
  tag_variant: 'personal' | 'system' | null;
  avatar_warm: string | null;
  avatar_nature: string | null;
  is_system: boolean;
  last_message: string;
  time_label: string;
  unread_count: number;
  search_keywords: string;
  pet_id: string | null;
}

export interface DbMessageRow {
  id: string;
  conversation_id: string;
  sender: 'me' | 'them' | 'system';
  text: string;
  timestamp: string;
}

export function mapUser(row: DbUserRow): UserProfile {
  return {
    id: row.id,
    phone: row.phone ?? undefined,
    email: row.email ?? undefined,
    name: row.name,
    bio: row.bio,
    verified: row.verified,
    city: row.city,
    district: row.district,
    theme: row.theme,
    notifyPush: row.notify_push,
    avatarWarm: row.avatar_warm,
    avatarNature: row.avatar_nature,
    headerAvatarWarm: row.header_avatar_warm,
    headerAvatarNature: row.header_avatar_nature,
  };
}

export function mapShelter(row: DbShelterRow): ShelterInfo {
  return {
    id: row.id,
    name: row.name,
    verified: row.verified,
    badgeText: row.badge_text,
    replyRateText: row.reply_rate_text,
    avatarWarm: row.avatar_warm,
    avatarNature: row.avatar_nature,
    address: row.address,
  };
}

export function mapPet(row: DbPetRow): Pet {
  return {
    id: row.id,
    name: row.name,
    species: row.species,
    breed: row.breed,
    gender: row.gender,
    age: row.age,
    distance: row.distance,
    cityDistrict: row.city_district,
    tags: row.tags || [],
    health: {
      vaccinated: row.health_vaccinated,
      neutered: row.health_neutered,
      dewormed: row.health_dewormed,
    },
    story: row.story,
    coverImage: row.cover_image,
    gallery: row.gallery || [],
    shelterId: row.shelter_id,
    featuredInApplication: row.featured_in_application,
    status: row.status,
  };
}

export function mapApplication(row: DbApplicationRow): AdoptionApplication {
  return {
    id: row.id,
    petId: row.pet_id,
    petName: row.pet_name,
    petThumb: row.pet_thumb,
    petBreedAge: row.pet_breed_age,
    shelterName: row.shelter_name,
    status: row.status,
    statusLabel: row.status_label,
    estimateText: row.estimate_text,
    currentStep: row.current_step,
    applicantName: row.applicant_name,
    applicantPhone: row.applicant_phone,
    housingType: row.housing_type,
    experience: row.experience,
    familyConsent: row.family_consent,
    dailyRoutine: row.daily_routine,
    balconySafe: row.balcony_safe,
    monthlyBudget: row.monthly_budget,
    emergencyPlan: row.emergency_plan,
    visitSlot: row.visit_slot,
    submittedAt: row.submitted_at,
  };
}

export function mapAppointment(row: DbAppointmentRow): Appointment {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    timeBadge: row.time_badge,
    statusText: row.status_text,
    isConfirmed: row.is_confirmed,
    petId: row.pet_id,
    petName: row.pet_name,
    petThumb: row.pet_thumb,
    shelterId: row.shelter_id,
    location: row.location,
    notes: row.notes,
  };
}

export function mapMessage(row: DbMessageRow): ChatMessage {
  return {
    id: row.id,
    sender: row.sender,
    text: row.text,
    timestamp: row.timestamp,
  };
}

export function mapConversation(
  row: DbConversationRow,
  messages: ChatMessage[]
): Conversation {
  return {
    id: row.id,
    shelterId: row.shelter_id,
    title: row.title,
    verified: row.verified,
    tag: row.tag ?? undefined,
    tagVariant: row.tag_variant ?? undefined,
    avatarWarm: row.avatar_warm ?? undefined,
    avatarNature: row.avatar_nature ?? undefined,
    isSystem: row.is_system,
    lastMessage: row.last_message,
    timeLabel: row.time_label,
    unreadCount: row.unread_count,
    searchKeywords: row.search_keywords,
    petId: row.pet_id ?? undefined,
    messages,
  };
}
