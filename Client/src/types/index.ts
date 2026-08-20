export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  meta?: PaginationMeta;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface Property {
  id: string;
  title: string;
  slug: string;
  description?: string;
  shortDescription?: string;
  coverImage?: string;
  images: string[];
  type: string;
  status: string;
  listingType: string;
  price: number;
  pricePerSqFt?: number;
  area: number;
  areaUnit: string;
  bedrooms?: number;
  bathrooms?: number;
  balconies?: number;
  floorNumber?: number;
  totalFloors?: number;
  facing?: string;
  furnishing?: string;
  age?: string;
  city: string;
  state: string;
  address: string;
  locality?: string;
  landmark?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
  isFeatured: boolean;
  viewCount: number;
  enquiryCount: number;
  createdAt: string;
  company?: { id: string; name: string; logo?: string; slug: string };
  project?: { id: string; name: string; slug: string };
  amenities?: Array<{ amenity: { id: string; name: string; icon?: string } }>;
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  description?: string;
  coverImage?: string;
  images: string[];
  status: string;
  type?: string;
  city: string;
  state: string;
  address: string;
  locality?: string;
  totalUnits?: number;
  availableUnits?: number;
  minPrice?: number;
  maxPrice?: number;
  possessionDate?: string;
  reraNumber?: string;
  isFeatured: boolean;
  viewCount: number;
  createdAt: string;
  company?: { id: string; name: string; logo?: string; slug: string };
  builderName?: string;
  developerName?: string;
  amenities?: Array<{ amenity: { id: string; name: string; icon?: string } }>;
  floorPlans?: Array<{
    id: string; name: string; type?: string; area?: number;
    bedrooms?: number; bathrooms?: number; image?: string; price?: number;
  }>;
  _count?: { properties: number; leads: number };
}

export interface Lead {
  id: string;
  name: string;
  email?: string;
  phone: string;
  status: string;
  source: string;
  priority: number;
  budget?: number;
  preferredCity?: string;
  propertyType?: string;
  bedrooms?: number;
  notes?: string;
  nextFollowUpAt?: string;
  createdAt: string;
  assignedTo?: { id: string; firstName: string; lastName: string; email: string };
  property?: { id: string; title: string; slug: string; city: string; price: number };
  project?: { id: string; name: string; slug: string };
  activities?: Array<{
    id: string; type: string; title: string; notes?: string;
    createdAt: string; user: { firstName: string; lastName: string };
  }>;
  _count?: { activities: number; siteVisits: number };
}

export interface User {
  id: string;
  email: string;
  phone?: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  role: string;
  status: string;
  isActive: boolean;
  isApproved: boolean;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  createdAt: string;
}
