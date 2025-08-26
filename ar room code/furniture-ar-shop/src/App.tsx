import React from 'react';
import Header from './components/UI/Header';
import Footer from './components/UI/Footer';
import ARViewer from './components/ARViewer';
import RoomUploader from './components/RoomUploader';
import FurnitureUploader from './components/FurnitureUploader';
import FurnitureList from './components/FurnitureList';

const App: React.FC = () => {
  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-grow">
        <ARViewer />
        <RoomUploader />
        <FurnitureUploader />
        <FurnitureList />
      </main>
      <Footer />
    </div>
  );
};

export default App;