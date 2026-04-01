import React from 'react';

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© {new Date().getFullYear()} ElectroShop. All rights reserved.</p>
    </footer>
  );
}

const styles = {
  footer: {
    height:'21vh',
    marginTop: '3rem',
    padding: '1.5rem',
    textAlign: 'center',
    background: '#0a1f44',
    color: '#38bdf8'
  }
};