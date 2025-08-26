import React, { useState } from 'react';

const RoomUploader: React.FC<{ onUpload: (file: File) => void }> = ({ onUpload }) => {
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
                accept=".glb, .gltf"
                onChange={handleFileChange}
                className="hidden"
                id="room-upload"
            />
            <label htmlFor="room-upload" className="cursor-pointer text-center block">
                {dragging ? 'Release to upload' : 'Drag & drop a room model here or click to select'}
            </label>
        </div>
    );
};

export default RoomUploader;