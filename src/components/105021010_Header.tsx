const Header = () => {
    return (
<header>
        <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html" className="main-header-logo">
          <img className="logo" src="./public/assets/images/logo.svg" alt="logo" />
        </a>
        <div className="aryaBtn-toggle-main mt-0">
          <ul className="side-menu-ul" id="menu-list-header">
            <li className="menu-btn active">
              <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#home">TRANG CHỦ</a>
            </li>
            <li className="menu-btn">
              <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#about">GIỚI THIỆU</a>
            </li>
            <li className="menu-btn">
              <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#services">DỊCH VỤ</a>
            </li>
            <li className="menu-btn">
              <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#portfolio">DỰ ÁN</a>
            </li>
            <li className="menu-btn">
              <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#testimonial">ĐÁNH GIÁ</a>
            </li>
            <li className="menu-btn">
              <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#resume">HỒ SƠ</a>
            </li>
            <li className="menu-btn">
              <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#pricingPlan">BẢNG GIÁ</a>
            </li>
            <li className="menu-btn">
              <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#blog">BLOG</a>
            </li>
            <li className="menu-btn">
              <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#contact">LIÊN HỆ</a>
            </li>
          </ul>
          <button id="menu-toggle" className="menu-toggle-button">
            <span className="hamburger" id="hamburger-1">
              <span className="line" />
              <span className="line" />
              <span className="line" />
            </span>
          </button>
        </div>
      </header>
    );
};
export default Header;