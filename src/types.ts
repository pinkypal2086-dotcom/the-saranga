/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  isSignature: boolean;
  isSpicy?: boolean;
  tags?: string[];
  image: string;
}

export interface Reservation {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: string;
  specialRequests?: string;
  status: 'confirmed' | 'pending' | 'cancelled';
  createdAt: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
  avatarText: string;
  dineIn: boolean;
}

export interface GalleryItem {
  id: string;
  url: string;
  caption: string;
  category: 'ambience' | 'dishes' | 'celebrations';
}
