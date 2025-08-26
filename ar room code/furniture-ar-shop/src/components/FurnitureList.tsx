import React from 'react';
import { useFurniture } from '../hooks/useFurniture';

const FurnitureList: React.FC = () => {
    const { furnitureItems, selectFurniture } = useFurniture();

    return (
        <div className="flex flex-col p-4">
            <h2 className="text-xl font-bold mb-4">Furniture List</h2>
            <div className="grid grid-cols-2 gap-4">
                {furnitureItems.length === 0 ? (
                    <p>No furniture uploaded. Please upload some furniture models.</p>
                ) : (
                    furnitureItems.map((item) => (
                        <div
                            key={item.id}
                            className="border rounded-lg p-2 cursor-pointer hover:shadow-lg"
                            onClick={() => selectFurniture(item.id)}
                        >
                            <img src={item.thumbnail} alt={item.name} className="w-full h-32 object-cover rounded" />
                            <h3 className="text-lg font-semibold mt-2">{item.name}</h3>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default FurnitureList;