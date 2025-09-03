import React, { useState } from "react";
export default function AgasaLandingHero() {
  const images = ["/im1.jpg", "/im2.jpg", "/im3.jpg"];
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState("next");

  const changeImage = (nextIndex, dir) => {
    setDirection(dir);
    setCurrent(nextIndex);
  };

  const handlePrev = () => {
    const nextIndex = current === 0 ? images.length - 1 : current - 1;
    changeImage(nextIndex, "prev");
  };

  const handleNext = () => {
    const nextIndex = current === images.length - 1 ? 0 : current + 1;
    changeImage(nextIndex, "next");
  };

  return (
    <div className="agasa-page bg-light">
      {/* Top Nav */}
      <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top py-3">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center gap-2" href="#">
            <span className="agasa-logo rounded-circle d-inline-flex align-items-center justify-content-center">★</span>
            <span className="fw-bold text-danger fs-4">AGASA</span>
          </a>

          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
            aria-controls="navMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navMenu">
            <ul className="navbar-nav ms-auto align-items-lg-center gap-lg-3">
              {[
                "Home",
                "Services",
                "Projects",
                "Why Agasa",
                "Events",
                "Blogs",
                "Contact Us",
              ].map((item) => (
                <li className="nav-item" key={item}>
                  <a className="nav-link fw-medium" href="#">{item}</a>
                </li>
              ))}
              <li className="nav-item ms-lg-2 mt-2 mt-lg-0">
                <a className="btn btn-dark rounded-pill px-3" href="#">Book Free Consulting</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="position-relative">
        <div className="hero-bg position-relative overflow-hidden">
          <div className={`slide-wrapper ${direction}`} key={current}>
            <img
              src={images[current]}
              alt="Background"
              className="w-100 h-100 object-fit-cover"
            />
          </div>
          <div className="hero-overlay position-absolute top-0 bottom-0 start-0 end-0"></div>
        </div>

        {/* Floating Right Cards */}
        <div className="d-none d-lg-block position-absolute end-0 top-50 translate-middle-y pe-3 pe-xl-5">
          <div className="d-flex align-items-center gap-3">
            <div className="agasa-card shadow-lg">
              <img src="/im2.jpg" alt="villa"/>
            </div>
            <div className="agasa-card shadow-lg d-none d-xl-block">
              <img src="/im3.jpg" alt="exterior"/>
            </div>
          </div>
        </div>

        {/* Vertical Enquire Now tab */}
        <a href="#" className="enquire-tab d-none d-md-flex align-items-center justify-content-center text-decoration-none fw-semibold">
          Enquire Now
        </a>

        {/* Content & Form */}
        <div className="container position-absolute start-0 end-0 hero-fore" style={{bottom: 0}}>
          <div className="row g-4 align-items-end pb-4 pb-md-5">
            <div className="col-lg-8 text-white">
              <h1 className="display-5 fw-bold lh-1 mb-2">Renovation & Restructuring Services</h1>
              <p className="fs-5 opacity-75 mb-4">To Revive and Reinvent</p>

              {/* Row 1 */}
              <div className="row g-3">
                <div className="col-md-6 col-lg-4">
                  <div className="input-group agasa-input">
                    <span className="input-group-text bg-transparent border-0 ps-3">
                      <i className="bi bi-person"></i>
                    </span>
                    <input className="form-control" placeholder="Name" />
                  </div>
                </div>
                <div className="col-md-6 col-lg-4">
                  <div className="input-group agasa-input">
                    <span className="input-group-text bg-transparent border-0 ps-3">
                      <i className="bi bi-telephone"></i>
                    </span>
                    <input className="form-control" placeholder="Phone number" />
                  </div>
                </div>
                <div className="col-md-6 col-lg-4">
                  <div className="input-group agasa-input">
                    <span className="input-group-text bg-transparent border-0 ps-3">
                      <i className="bi bi-envelope"></i>
                    </span>
                    <input className="form-control" placeholder="Email" />
                  </div>
                </div>
                <div className="col-md-6 col-lg-4">
                  <div className="input-group agasa-input">
                    <span className="input-group-text bg-transparent border-0 ps-3">
                      <i className="bi bi-geo-alt"></i>
                    </span>
                    <input className="form-control" placeholder="Location of your plot" />
                  </div>
                </div>
              </div>

              {/* Row 2 */}
              <div className="row g-3 mt-1 align-items-center">
                <div className="col-sm-6 col-lg-3">
                  <div className="agasa-input">
                    <select className="form-select">
                      <option>Size of plot</option>
                      <option>30 x 40</option>
                      <option>40 x 60</option>
                      <option>50 x 80</option>
                    </select>
                  </div>
                </div>
                <div className="col-sm-6 col-lg-3">
                  <div className="agasa-input d-flex align-items-center">
                    <select className="form-select">
                      <option>Estimated Project</option>
                      <option>₹10–25 L</option>
                      <option>₹25–50 L</option>
                      <option>₹50 L+</option>
                    </select>
                    <span className="ms-2 small opacity-75">▼</span>
                  </div>
                </div>
                <div className="col-lg-3">
                  <div className="captcha-box d-flex align-items-center justify-content-center">
                    I'm not a robot
                  </div>
                </div>
                <div className="col-lg-3 text-lg-end">
                  <a href="#" className="btn btn-outline-light px-4 rounded-pill">Contact Us</a>
                </div>

                <div className="col-12 d-flex gap-3 mt-2">
                  <button className="nav-arrow" aria-label="Previous" onClick={handlePrev}>‹</button>
                  <button className="nav-arrow" aria-label="Next" onClick={handleNext}>›</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .agasa-logo{width:36px;height:36px;border:2px solid #e74c3c;color:#e74c3c;font-weight:900}
        .hero-bg{height:78vh;min-height:540px;max-height:860px;overflow:hidden;position:relative;}
        .slide-wrapper{position:absolute;top:0;left:0;width:100%;height:100%;animation:slideIn 0.5s forwards;}
        .slide-wrapper.prev{animation:slideInPrev 0.5s forwards;}

        @keyframes slideIn {
          from {transform:translateX(100%);}
          to {transform:translateX(0);}
        }
        @keyframes slideInPrev {
          from {transform:translateX(-100%);}
          to {transform:translateX(0);}
        }

        .hero-bg img{filter:contrast(1.05) saturate(1.05);width:100%;height:100%;object-fit:cover;}
        .hero-overlay{background:linear-gradient(180deg,rgba(0,0,0,.25) 0%, rgba(0,0,0,.45) 45%, rgba(0,0,0,.75) 100%); z-index:1; pointer-events:none;}
        .hero-fore{z-index:2;}
        .hero-play{position:absolute;top:42%;left:58%;transform:translate(-50%,-50%);width:64px;height:64px;z-index:3;}
        .hero-play .triangle{display:inline-block;margin-left:2px;width:0;height:0;border-left:16px solid #000;border-top:10px solid transparent;border-bottom:10px solid transparent}
        .agasa-card{width:240px;height:180px;border-radius:22px;overflow:hidden;}
        .agasa-card img{width:100%;height:100%;object-fit:cover}
        .enquire-tab{position:absolute;right:0;top:45%;transform:translateY(-50%) rotate(-90deg);transform-origin:right top;background:#29b765;color:#fff;padding:.5rem 1rem;border-radius:12px 12px 0 0;z-index:3;}
        .agasa-input{background:rgba(255,255,255,.15);backdrop-filter:blur(4px);border-radius:12px;padding:.35rem .35rem;border:1px solid rgba(255,255,255,.35)}
        .agasa-input .form-control,.agasa-input .form-select{background:transparent;border:0;color:#fff}
        .agasa-input .form-control::placeholder{color:#f1f1f1}
        .agasa-input .input-group-text{color:#fff}
        .captcha-box{height:56px;border-radius:12px;background:#fff;color:#333}
        .nav-arrow{width:44px;height:44px;border-radius:50%;background:#ffffff22;border:1px solid #ffffff55;color:#fff}
        .object-fit-cover{object-fit:cover}
        @media (max-width: 991.98px){
          .hero-bg{height:82vh}
          .hero-play{left:50%;}
        }
      `}</style>
    </div>
  );
}
