import { Pet } from '../../types';

const API_BASE_URL = 'http://localhost:8000/api';

export const fetchPets = async (): Promise<Pet[]> => {
    try {
        const response = await fetch(`${API_BASE_URL}/pets`);
        if (!response.ok) {
            throw new Error('Failed to fetch pets');
        }
        return await response.json();
    } catch (error) {
        console.error('Error fetching pets:', error);
        return [];
    }
};

export const fetchPetById = async (id: string): Promise<Pet | null> => {
    try {
        const response = await fetch(`${API_BASE_URL}/pets/${id}`);
        if (!response.ok) {
            if (response.status === 404) return null;
            throw new Error('Failed to fetch pet details');
        }
        return await response.json();
    } catch (error) {
        console.error(`Error fetching pet ${id}:`, error);
        return null;
    }
};
