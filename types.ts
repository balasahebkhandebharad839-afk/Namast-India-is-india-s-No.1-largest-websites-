export interface Destination {
  id: string;
  name: string;
  location: string;
  description: string;
  imageSeed: number; // For picsum
  category: 'History' | 'Nature' | 'Spiritual' | 'Beach' | 'Adventure';
}

export interface TravelQueryResponse {
  markdown: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}