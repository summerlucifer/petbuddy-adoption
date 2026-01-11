export interface Pet {
  id: string;
  name: string;
  species: 'dog' | 'cat' | 'rabbit' | 'other';
  age: string;
  distance: string;
  image: string;
  breed?: string;
  gender?: 'Male' | 'Female';
  weight?: string;
  location: string;
  status: 'available' | 'adopted' | 'pending';
  tags: string[];
  description: string;
  shelter: {
    name: string;
    logo: string;
    note?: string;
  };
  themeColor: 'green' | 'orange'; // To handle the different UI themes seen in screenshots
}

export interface User {
  name: string;
  avatar: string;
}

export interface Message {
  id: string;
  sender: string;
  avatar: string;
  content: string;
  time: string;
  unread: boolean;
  type: 'system' | 'chat';
}