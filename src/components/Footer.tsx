import React from 'react';
import styles from './Footer.module.css';

const Footer: React.FC = () => {
  return (
    <footer className={styles.footer}>
      <p>&copy; 2030 热爱莎头与丞磊的星球. 保留所有权利。</p>
      <p>
        <a href="/about">关于我们</a> | <a href="/articles">文章合集</a>
      </p>
    </footer>
  );
};

export default Footer;