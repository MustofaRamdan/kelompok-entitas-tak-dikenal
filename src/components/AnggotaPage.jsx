import React from 'react';
import { motion } from 'framer-motion';

const AnggotaPage = ({ setPage }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="page-container">
      <h2>Anggota Kelompok</h2>
      <motion.ul variants={containerVariants} initial="hidden" animate="visible">
        <motion.li variants={itemVariants}>Rafif Fathi Rayyan</motion.li>
        <motion.li variants={itemVariants}>Rakha Dhirgam Ahmania</motion.li>
        <motion.li variants={itemVariants}>Naufal Rafi Abdillah</motion.li>
        <motion.li variants={itemVariants}>Shiddiq A</motion.li>
        <motion.li variants={itemVariants}>Jeremiah Sung</motion.li>
        <motion.li variants={itemVariants}>Agung</motion.li>
      </motion.ul>
      <motion.button
        className="back-button"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setPage('home')}
      >
        Kembali
      </motion.button>
    </div>
  );
};

export default AnggotaPage;
