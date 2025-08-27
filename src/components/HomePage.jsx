import React from 'react';
import { motion } from 'framer-motion';

const HomePage = ({ setPage }) => {
  return (
    <div className="page-container">
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 120 }}
      >
        Kelompok Entitas Tak Dikenal
      </motion.h1>
      <div className="button-container">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setPage('anggota')}
        >
          Lihat Anggota Kelompok
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setPage('materi')}
        >
          Lihat Materi Elips
        </motion.button>
      </div>
    </div>
  );
};

export default HomePage;
