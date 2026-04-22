import React from 'react';
import styles from './Sidebar.module.css';
import reactSvg from '../assets/touxiang.jpg';
import hezhao from '../assets/partner1.jpg';
import beiying from '../assets/partner2.png';

// 🔥 在这里加你新的两张图（自己改文件名）
import photo3 from '../assets/partner3.jpg';
import photo4 from '../assets/partner4.jpg';

interface SidebarProps {
  onSubscribe?: (email: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ onSubscribe }) => {

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const email = formData.get('email') as string;

    if (email && onSubscribe) {
      onSubscribe(email);
      event.currentTarget.reset();
    } else if (!email) {
      alert('请输入邮箱地址');
    }
  };

  return (
    <aside className={styles.sidebar}>
      {/* 作者简介 */}
      <section className={styles.widget}>
        <h3>关于作者</h3>
        <div className={styles.authorInfo}>
          <img
            src={reactSvg}
            alt="wuziman"
            className={styles.avatar}
          />
          <p>我们未来继续努力。</p>
        </div>
      </section>

      {/* 社交链接 */}
      <section className={styles.widget}>
        <h3>关注我</h3>
        <ul className={styles.socialLinks}>
          <li><a href="#" aria-label="GitHub">GitHub</a></li>
          <li><a href="#" aria-label="Twitter">Twitter</a></li>
          <li><a href="#" aria-label="LinkedIn">LinkedIn</a></li>
        </ul>
      </section>

      {/* 订阅 */}
      <section className={`${styles.widget} ${styles.ctaWidget}`}>
        <h3>订阅更新</h3>
        <p>获取最新的文章和技术干货，每周发送一次，随时退订。</p>
        <form className={styles.subscribeForm} onSubmit={handleSubmit}>
          <input type="email" name="email" placeholder="你的邮箱" required />
          <button type="submit">订阅</button>
        </form>
      </section>

      {/* 合作伙伴 —— 🔥 这里变成 4 张图 */}
      <section className={styles.widget}>
        <h3>合作伙伴</h3>
        <div className={styles.partners}>
          <img src={hezhao} alt="Partner 1" />
          <img src={beiying} alt="Partner 2" />
          <img src={photo3} alt="Partner 3" />
          <img src={photo4} alt="Partner 4" />
        </div>
      </section>
    </aside>
  );
};

export default Sidebar;