import React, { useEffect, useState } from 'react';
import styles from './Header.module.css';
import { useTheme } from '../context/ThemeContext';
import { Link } from 'react-router-dom';
import bgLight from '../assets/header2.jpg';
import bgDark from '../assets/header3.jpg';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
  const { theme, toggleTheme } = useTheme();
  const currentBg = theme === 'light' ? bgLight : bgDark;

  // 🔥 时间逻辑加在这里
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header
      className={styles.header}
      style={{ backgroundImage: `url(${currentBg})` }}
    >
      <div className={styles.welcome}>WELCOME!!</div>

      <button onClick={toggleTheme} className={styles.themeButton}>
        {theme === 'light' ? '🌙 暗黑 mode' : '☀️ 明亮 mode'}
      </button>

      {/* 🔥 导航这里加时间！！就在首页左边！！ */}
      <nav className={styles.headerNav}>
        {/* ✅ 时间在这里！！！ */}
        <span className={styles.navTime}>{currentTime.toLocaleTimeString()}</span>
        
        <Link to="/">首页</Link>
        <Link to="/articles">关于莎头</Link>
        <Link to="/about">关于丞磊</Link>
      </nav>
    </header>
  );
};

export default Header;