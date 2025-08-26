import React, { useState } from 'react';

const FurnitureUploader: React.FC<{ onUpload: (file: File) => void }> = ({ onUpload }) => {
    const [dragging, setDragging] = useState(false);

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragging(true);
    };

    const handleDragLeave = () => {
        setDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setDragging(false);
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            onUpload(files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files && files.length > 0) {
            onUpload(files[0]);
        }
    };

    return (
        <div
            className={`border-2 border-dashed rounded-lg p-4 ${dragging ? 'border-blue-500' : 'border-gray-300'}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <input
                type="file"
                accept=".glb,.gltf"
                onChange={handleFileChange}
                className="hidden"
                id="furniture-upload"
            />
            <label htmlFor="furniture-upload" className="cursor-pointer text-center block">
                {dragging ? 'Drop your furniture model here!' : 'Drag and drop a furniture model here or click to upload'}
            </label>
        </div>
    );
};

export default FurnitureUploader;