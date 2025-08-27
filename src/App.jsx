import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HomePage from './components/HomePage';
import AnggotaPage from './components/AnggotaPage';
import MateriPage from './components/MateriPage';
import './App.css';

function App() {
  const [page, setPage] = useState('home'); // 'home', 'anggota', or 'materi'

  const pageVariants = {
    initial: {
      opacity: 0,
      y: 50,
      scale: 0.8,
    },
    in: {
      opacity: 1,
      y: 0,
      scale: 1,
    },
    out: {
      opacity: 0,
      y: -50,
      scale: 1.2,
    },
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.7,
  };

  const renderPage = () => {
    switch (page) {
      case 'anggota':
        return <AnggotaPage setPage={setPage} />;
      case 'materi':
        return <MateriPage setPage={setPage} />;
      default:
        return <HomePage setPage={setPage} />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={page}
        initial="initial"
        animate="in"
        exit="out"
        variants={pageVariants}
        transition={pageTransition}
      >
        {renderPage()}
      </motion.div>
    </AnimatePresence>
  );
}

export default App;
