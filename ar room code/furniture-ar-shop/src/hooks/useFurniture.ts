import { useState } from 'react';
import { FurnitureItem } from '../types';

const useFurniture = () => {
    const [furnitureItems, setFurnitureItems] = useState<FurnitureItem[]>([]);
    const [selectedFurniture, setSelectedFurniture] = useState<FurnitureItem | null>(null);

    const addFurniture = (item: FurnitureItem) => {
        setFurnitureItems(prevItems => [...prevItems, item]);
    };

    const removeFurniture = (id: string) => {
        setFurnitureItems(prevItems => prevItems.filter(item => item.id !== id));
    };

    const selectFurniture = (id: string) => {
        const item = furnitureItems.find(item => item.id === id);
        setSelectedFurniture(item || null);
    };

    return {
        furnitureItems,
        selectedFurniture,
        addFurniture,
        removeFurniture,
        selectFurniture,
    };
};

export default useFurniture;