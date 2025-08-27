import React from 'react';
import { motion } from 'framer-motion';
import './MateriPage.css'; // We'll create this for specific styles

const MateriCard = ({ title, children }) => (
  <motion.div 
    className="materi-card"
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <h3>{title}</h3>
    {children}
  </motion.div>
);

const MateriPage = ({ setPage }) => {
  return (
    <div className="page-container materi-container">
      <h2>Materi Elips</h2>
      <div className="materi-scroll-area">
        <MateriCard title="1. Definisi Elips">
          <p>• Tempat kedudukan titik-titik yang jumlah jaraknya ke dua titik tetap (fokus) selalu konstan.</p>
          <p>• Memiliki dua sumbu simetri: sumbu mayor (panjang) dan sumbu minor (pendek).</p>
        </MateriCard>
        <MateriCard title="2. Unsur-Unsur Elips">
          <ul>
            <li>Pusat Elips (O)</li>
            <li>Fokus (F₁ dan F₂)</li>
            <li>Sumbu Mayor (2a) & Sumbu Minor (2b)</li>
            <li>Jarak fokus ke pusat: c, dengan c² = a² – b²</li>
            <li>Eksentrisitas: e = c/a (0 &lt; e &lt; 1)</li>
          </ul>
        </MateriCard>
        <MateriCard title="3. Jenis-Jenis Elips">
          <p>• <strong>Elips Horizontal:</strong> Sumbu mayor sejajar dengan sumbu X (a > b).</p>
          <p>• <strong>Elips Vertikal:</strong> Sumbu mayor sejajar dengan sumbu Y (b > a).</p>
          <div className="ellipse-visual-container">
            <div className="ellipse-item">
              <div className="ellipse-horizontal"></div>
              <span>Horizontal</span>
            </div>
            <div className="ellipse-item">
              <div className="ellipse-vertical"></div>
              <span>Vertikal</span>
            </div>
          </div>
        </MateriCard>
        <MateriCard title="4 & 5. Persamaan Elips Pusat di (0,0)">
          <p>• Horizontal: x²/a² + y²/b² = 1 (a > b)</p>
          <p>• Vertikal: x²/b² + y²/a² = 1 (b > a)</p>
        </MateriCard>
        <MateriCard title="6. Persamaan Elips Pusat di (h,k)">
          <p>• Horizontal: (x-h)²/a² + (y-k)²/b² = 1</p>
          <p>• Vertikal: (x-h)²/b² + (y-k)²/a² = 1</p>
        </MateriCard>
        <MateriCard title="7. Kedudukan Titik & Garis">
          <p><strong>Kedudukan Titik P(x₀,y₀):</strong></p>
          <ul>
            <li>Di dalam: x₀²/a² + y₀²/b² &lt; 1</li>
            <li>Pada elips: x₀²/a² + y₀²/b² = 1</li>
            <li>Di luar: x₀²/a² + y₀²/b² > 1</li>
          </ul>
          <p><strong>Kedudukan Garis (y=mx+c):</strong></p>
          <ul>
            <li>Memotong 2 titik: D > 0</li>
            <li>Menyinggung: D = 0</li>
            <li>Tidak memotong: D &lt; 0</li>
          </ul>
        </MateriCard>
        <MateriCard title="8. Garis Singgung di Titik pada Elips">
          <p>• Pusat (0,0): x₁x/a² + y₁y/b² = 1</p>
          <p>• Pusat (h,k): (x₁-h)(x-h)/a² + (y₁-k)(y-k)/b² = 1</p>
        </MateriCard>
        <MateriCard title="9. Garis Singgung dari Titik Luar">
          <p>• Gunakan persamaan garis polar: x₀x/a² + y₀y/b² = 1.</p>
          <p>• Titik singgung didapat dari irisan garis polar dengan elips.</p>
        </MateriCard>
        <MateriCard title="10. Garis Singgung dengan Gradien m">
          <p>• Pusat (0,0): y = mx ± √(a²m² + b²)</p>
          <p>• Pusat (h,k): (y-k) = m(x-h) ± √(a²m² + b²)</p>
        </MateriCard>
      </div>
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

export default MateriPage;
