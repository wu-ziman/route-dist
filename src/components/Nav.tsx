import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './Nav.module.css';

const Nav = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className={styles.nav}>
      {/* ✅ 时间在这里！在首页左边！ */}
      <span className={styles.time}>{currentTime.toLocaleTimeString()}</span>
      <NavLink to="/">首页</NavLink>
      <NavLink to="/articles">关于莎头</NavLink>
      <NavLink to="/about">关于丞磊</NavLink>
    </nav>
  );
};

export default Nav;