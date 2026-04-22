import React from 'react';
import { Helmet } from 'react-helmet-async';
import styles from './Pages.module.css';

import about1 from '../assets/about1.png';
import about2 from '../assets/about2.png';
import about3 from '../assets/about3.png';
import chengleiVideo from '../assets/chenglei.mp4'; // ！

const AboutPage: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>关于我 | 我的技术博客</title>
        <meta name="description" content="全栈工程师张三，分享前端工程化与性能优化心得。" />
      </Helmet>
      
      <div className={styles.page}>
        <h1 className={styles.pageTitle}>丞磊</h1>
        
        <div className={styles.aboutContent}>
          <p>👋 你好，我来给大家介绍一下我喜欢的演员。</p>
          <p>他是一位靠演技和角色魅力出圈的演员，作品里的每一个眼神和细节都让人印象深刻。</p>
          <p>我特别喜欢他塑造角色的方式，不管是古装还是现代，都能演出独有的氛围感和张力。</p>
          <p>这个页面记录了我对他作品的一些喜欢和感受，也分享一些让我心动的瞬间。</p>
          <p>📬 如果你也喜欢他，欢迎和我一起聊聊~</p>
        </div>

        <div className={styles["projects-section"]}>
          <h3>🌟 关于丞磊</h3>
          <div className={styles["project-card"]}>
            <span>✨ 他是谁？</span>
            <p>丞磊，一位凭借扎实演技和干净气质被大家熟知的演员。他对角色的认真和生活里的松弛感，一直是我很欣赏的状态。</p>
          </div>
          <div className={styles["project-card"]}>
            <span>🎬 他的作品</span>
            <p>从古装到现代剧，他塑造了很多让人印象深刻的角色。我最喜欢的是他那种“不刻意”的氛围感，温柔又有力量。</p>
          </div>
          <div className={styles["project-card"]}>
            <span>💡 为什么喜欢他？</span>
            <p>因为他的身上有种“认真生活”的质感，对职业保持敬畏，对生活保持温柔，这种状态很值得学习。</p>
          </div>

          <div className={styles.photoGallery}>
            <img src={about1} alt="照片1" className={styles.photo} />
            <img src={about2} alt="照片2" className={styles.photo} />
            <img src={about3} alt="照片3" className={styles.photo} />
          </div>
        </div>
        
        

        {/* ====================== 视频区域 ====================== */}
        <div style={{ marginTop: "30px" }}>
          <h3 style={{ marginBottom: "15px", fontSize: "18px" }}>🎬 丞磊角色名场面混剪</h3>
          <video
            controls
            muted
            loop
            playsInline
            style={{
              width: "100%",
              borderRadius: "10px",
              backgroundColor: "#000",
            }}
          >
            <source src={chengleiVideo} type="video/mp4" />
            您的浏览器不支持视频播放
          </video>
        </div>

        <div className={styles.highlightCta} style={{ marginTop: "30px" }}>
          <p>✨ 丞磊逐光而行，未来一路繁花～</p>
        </div>
      </div>
    </>
  );
};

export default AboutPage;