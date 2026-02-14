
export interface AdmissionApplication {
  id: string;
  studentName: string;
  guardianName: string;
  phone: string;
  targetClass: string;
  address: string;
  submittedAt: string;
  status: 'pending' | 'reviewed' | 'accepted';
  studentPhoto?: string;
  birthCertificate?: string;
  fatherPhoto?: string;
  motherPhoto?: string;
}

export interface FeatureItem {
  title: string;
  desc: string;
  icon: string;
  viewLink?: ViewMode;
}

export interface TeacherItem {
  id: string;
  name: string;
  designation: string;
  photo: string;
  details: string;
}

export interface NoticeItem {
  id: string;
  date: string;
  title: string;
}

export interface GalleryItem {
  url: string;
  title: string;
}

export interface AIAssistantConfig {
  systemInstruction: string;
  welcomeMessage: string;
}

export interface HomeContent {
  hero: {
    title: string;
    subtitle: string;
    bgImage: string;
  };
  features: FeatureItem[];
  notices: NoticeItem[];
  gallery: GalleryItem[];
  teachers: TeacherItem[];
  aiAssistant: AIAssistantConfig;
  contact: {
    phone: string;
    address: string;
    email: string;
  };
}

export enum ViewMode {
  HOME = 'home',
  ADMIN = 'admin',
  APPLY = 'apply',
  TEACHERS = 'teachers'
}
