export type RelationshipType =
  | 'FRIEND'
  | 'FAMILY'
  | 'COWORKER'
  | 'PARTNER'
  | 'ACQUAINTANCE'
  | 'OTHER';

export type TimeSlot = 'AFTERNOON' | 'EVENING' | 'NIGHT' | 'DAWN';

export interface UserResponse {
  id: number;
  email: string;
  nickname: string;
  createdAt: string | null;
}

export interface FriendResponse {
  id: number;
  name: string;
  relationship: RelationshipType;
  lastIncludedAt: string | null;
  includedCount: number;
  createdAt: string | null;
}

export interface SessionFriendResponse {
  id: number;
  name: string;
  relationship: RelationshipType;
}

export interface DrinkingSessionResponse {
  id: number;
  title: string;
  purpose: string;
  sessionDate: string;
  timeSlot: TimeSlot;
  placeName: string | null;
  friends: SessionFriendResponse[];
  mainDrink: string | null;
  hashtags: string[];
  moodTags: string[];
  memo: string | null;
  nextConversation: string | null;
  imageUrls: string[];
  createdAt: string | null;
  updatedAt: string | null;
}

export interface ApiErrorResponse {
  code: string;
  message: string;
  fieldErrors?: { field: string; message: string }[];
}

export interface CreateSessionRequest {
  title: string;
  purpose: string;
  sessionDate: string;
  timeSlot: TimeSlot;
  placeName?: string;
  friendIds: number[];
  mainDrink?: string;
  hashtags: string[];
  moodTags: string[];
  memo?: string;
  nextConversation?: string;
}
