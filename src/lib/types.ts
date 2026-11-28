export type UserRole = 'developer' | 'sheikh' | 'trustee' | 'supervisor' | 'member' | 'visitor';
export type Gender = 'male' | 'female';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string; // الاسم الرباعي
  gender: Gender;
  dob: string; // YYYY-MM-DD
  mother_name: string; // اسم الأم الرباعي (محجوب عن الذكور)
  phone: string;
  governorate: string;
  district: string;
  role: UserRole;
  is_approved: boolean;
  avatar_url?: string;
  bio?: string;
  created_at?: string;
}

export interface WifeEntry {
  id?: string;
  wife_number: number;
  wife_name: string;
  wife_tribe: string;
  marriage_date: string;
}

export interface ChildEntry {
  id?: string;
  child_order: number;
  name: string;
  gender: Gender;
  dob: string;
  is_married: boolean;
  children_count: number;
}

export interface TreeNode {
  id: string;
  tribe_id?: string;
  name: string;
  gender: Gender;
  father_id: string | null;
  generation_level: number;
  birth_year?: number;
  death_year?: number;
  profile_id?: string;
  title?: string;
  is_living?: boolean;
  notes?: string;
  children?: TreeNode[];
}

export interface Post {
  id: string;
  author_id: string;
  author_name: string;
  author_avatar?: string;
  author_role: UserRole;
  content: string;
  image_url?: string;
  video_url?: string;
  visibility: 'public' | 'clan_only';
  created_at: string;
  likes_count: number;
  comments_count: number;
  reactions: { [key: string]: number };
  user_reaction?: string;
}

export interface PostComment {
  id: string;
  post_id: string;
  author_id?: string;
  author_name: string;
  content: string;
  is_guest: boolean;
  created_at: string;
}

export interface Biography {
  id: string;
  member_id: string;
  member_name: string;
  gender: Gender;
  title: string;
  content: string;
  historical_era?: string;
  achievements?: string;
  created_at: string;
  comments_count?: number;
}

export interface BioComment {
  id: string;
  bio_id: string;
  author_id: string;
  author_name: string;
  author_gender: Gender;
  content: string;
  created_at: string;
}

export interface HeritageBook {
  id: string;
  title: string;
  author: string;
  year_published: string;
  mention_context: string;
  cover_image: string;
  download_url?: string;
}

export interface PhotoMemory {
  id: string;
  title: string;
  era: string;
  image_url: string;
  description: string;
}
