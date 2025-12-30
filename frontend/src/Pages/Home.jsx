import React from "react";
import heroImg from "../assets/hero.png";
import Imglogo from "../assets/Image.png";
import user from "../assets/user.png";
import calendar from "../assets/calendar.png";
import drawing from "../assets/drawing.png";
import portfolio from "../assets/portfolio.png";
import Word from "../assets/Word.png";
import Shopify from "../assets/Shopify.png";
import Wix from "../assets/Wix.png";
import WooCommerce from "../assets/WooCommerce.png";
import Mask from "../assets/Mask.png";
import Reacts from "../assets/React.png";
import Angular from "../assets/Angular.png";
import Php from "../assets/Php.png";
import Adobe from "../assets/Adobe.png";
import Figma from "../assets/Figma.png";
import Xd from "../assets/Xd.png";
import Html from "../assets/Html.png";
import Css from "../assets/Css.png";
import Ai from "../assets/Ai.png";
import design from "../assets/design.png";
import Lock from "../assets/Lock.png";
import Mark2 from "../assets/Mark2.png";
import Mark1 from "../assets/Mark1.png";
import Video from "../assets/Video.png";
import app from "../assets/app.png";
import web from "../assets/web.png";
import sho from "../assets/sho.png";
import dev from "../assets/dev.png";
import your from "../assets/your.png";
import quote from "../assets/quote.png";
import quote1 from "../assets/quote1.png";


import {ArrowLeft, ArrowRight} from "lucide-react";
import "./OfferingSection.css";
import "./ProjectAreaWorks.css";
import "./Project.css";

export default function Home() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="">
        <div className="container">
          <div className="row align-items-center">
            {/* LEFT */}
            <div className="col-lg-6 text-center text-lg-start">
              <h1 className="fw-bold display-5">
                <span className="text-danger">Build & Modernize</span>{" "}
                <img src={your} alt="your" />
                <br />
                Mobile Apps
              </h1>

              <h3 className="text-danger fw-bold mt-2">With CodingInfotech</h3>

              <p className=" text-muted mt-4 d-flex align-items-start gap-2">
                <img
                  src={Imglogo}
                  alt="Imglogo"
                  width="35"
                  height="35"
                  style={{ marginTop: "4px" }}
                />
                <span>
                  Where Excellence Meets Innovation
                  <br />
                  An Award-Winning IT Service Company
                </span>
              </p>

              <div className="mt-5">
                <button className="btn btn-dark px-4 py-1 me-3 rounded-5">
                  Our Services
                </button>
                <button className=" btn btn-outline-dark px-4 py-1 rounded-5 text-black">
                  Contact Us
                </button>
              </div>
            </div>

            {/* RIGHT IMAGE */}
           {/* RIGHT IMAGE WITH FLOATING BADGES */}
<div className="col-lg-6 text-center mt-4 mt-lg-0 position-relative hero-image-wrapper">

  {/* HERO IMAGE */}
  <img
    src={heroImg}
    alt="Hero"
    className="img-fluid hero-main-img"
  />

  {/* BADGE 1 */}
  <div className="hero-badge badge-1">
    <img src={sho} alt="Shopify" width="18" />
    <span>Shopify Expert</span>
  </div>

  {/* BADGE 2 */}
  <div className="hero-badge badge-2">
    <img src={app} alt="App Dev" width="18" />
    <span>App Development</span>
  </div>

  {/* BADGE 3 */}
  <div className="hero-badge badge-3">
    <img src={dev} alt="Web Dev" width="18" />
    <span>Website Development</span>
  </div>

  {/* BADGE 4 */}
  <div className="hero-badge badge-4">
    <img src={web} alt="Design" width="18" />
    <span>Web And App Design</span>
  </div>

</div>

          </div>
        </div>
      </section>

      {/* OUR OFFERING */}
      <div id="home">
        <section className="py-5 text-light offering-section">
          <div className="container">
            {/* Heading */}
            <div className="text-center mb-5">
              <small
                className="text-uppercase text-white d-block mb-3"
                style={{ letterSpacing: "12px", fontSize: "13px" }}
              >
                Our Offering
              </small>
              <h2 className="fw-bold mt-2 w-70">
                
                The Last Digital Agency You'll Ever Need 
              </h2>
              <p
                className=" mt-4 mx-auto hfont"
                style={{ maxWidth: "620px" }}
              >
                Suspendisse ut magna porttitor, sollicitudin ligula at, molestie
                dolor. Vivamus a ligula ut velit placerat egestas at id leo.
                Nulla ac volutpat nunc. Nulla facilisi. Pellentesque tempus
                tellus ut magna porttitor scelerisque.
              </p>
            </div>

            {/* Cards */}
            <div className="row g-4 justify-content-center has ">
              <div className="col-md-6 col-lg-3 has">
                <div className="card h-100 text-center p-5 glass-card">
                  <img
                    src={calendar}
                    alt="uers"
                    width="35"
                    height="35"
                    style={{ marginTop: "4px" }}
                    className="mb-3 d-block mx-auto  "
                  />

                  <h6 className="fw-semibold">
                    10+ Years Of <br /> Market Experience
                  </h6>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 text-center p-5 glass-card">
                  <img
                    src={drawing}
                    alt="uers"
                    width="35"
                    height="35"
                    style={{ marginTop: "4px" }}
                    className="mb-3 d-block mx-auto  "
                  />
                  <h6 className="fw-semibold">
                    Unique Technologies <br /> & Modern Approach
                  </h6>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 text-center p-5 glass-card">
                  <img
                    src={portfolio}
                    alt="uers"
                    width="35"
                    height="35"
                    style={{ marginTop: "4px" }}
                    className="mb-3 d-block mx-auto "
                  />
                  <h6 className="fw-semibold">
                    100+ Successful <br /> Cases in Portfolio
                  </h6>
                </div>
              </div>

              <div className="col-md-6 col-lg-3">
                <div className="card h-100 text-center p-5 glass-card">
                  <img
                    src={user}
                    alt="uers"
                    width="35"
                    height="35"
                    style={{ marginTop: "4px" }}
                    className="mb-3 d-block mx-auto text-info  "
                  /> 
                  <h6 className="fw-semibold">
                    Customer Satisfaction <br /> Is Our Top Priority
                  </h6>
                </div>
              </div>
            </div>
          </div>
          <hr className="myhr" />
        </section>

        {/* ===== OUR EXPERTISE ===== */}

        <section className=" expertise-section text-center text-light mb-5">
          <div className="container">
            {/* Heading */}

            <h2 className="fw-bold mb-3">Our Expertise</h2>

            <p
              className=" mt-4 mb-5 mx-auto hfont"
              style={{ maxWidth: "620px" }}
            >
              Suspendisse ut magna porttitor, sollicitudin ligula at, molestie
              dolor. Vivamus a ligula ut velit placerat egestas at id leo. Nulla
              ac volutpat nunc. Nulla facilisi. Pellentesque tempus tellus ut
              magna porttitor scelerisque.
            </p>

            {/* Icons */}
            <div className="row justify-content-center g-4 mb-3">
              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={Word} alt="WordPress" width="64" />
                </div>
              </div>

              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={Shopify} alt="Shopify" width="64" />
                </div>
              </div>

              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={Wix} alt="Wix" width="64" />
                </div>
              </div>

              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={WooCommerce} alt="WooCommerce" width="64" />
                </div>
              </div>
              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={Mask} alt="Mask" width="64" />
                </div>
              </div>

              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={Reacts} alt="React" width="64" />
                </div>
              </div>
            </div>

            {/* ICON ROW 2 */}
            <div className="row justify-content-center g-4">
              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={Angular} alt="Angular" width="64" />
                </div>
              </div>

              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={Php} alt="Php" width="64" />
                </div>
              </div>

              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={Adobe} alt="Adobe XD" width="64" />
                </div>
              </div>

              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={Figma} alt="Figma" width="64" />
                </div>
              </div>

              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={Xd} alt="Xd" width="64" />
                </div>
              </div>
            </div>

            <div className="row justify-content-center mb-5 g-4">
              <div className="col-4 col-sm-3 mb-5 col-md-2">
                <div className="expertise-icon">
                  <img src={Html} alt="Html" width="64" />
                </div>
              </div>

              <div className="col-4 col-sm-3 col-md-2">
                <div className="expertise-icon">
                  <img src={Css} alt="Css" width="64" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Project Area Works */}

      <section className="py-5 bg-white">
        <div className="container">
          {/* Heading */}
          <div className="mb-4">
            <small className="text-uppercase text-muted letter-space">
              Our
            </small>
            <h3 className="fw-bold mt-1">Project Area Works</h3>
          </div>

          {/* Grid */}
          <div className="row g-4">
            {/* ROW 1 → 2 IMAGES */}
            <div className="row g-4 ">
              <div className="col-md-6">
                <div className="project-card active-card">
                  <img src={Ai} alt="Project" />
                </div>
              </div>

              <div className="col-md-6">
                <div className="project-card">
                  <img src={Lock} alt="Project" />
                </div>
              </div>
            </div>

            {/* ROW 2 → 3 IMAGES */}
            <div className="row g-2">
              <div className="col-md-4">
                <div className="project-card">
                  <img src={Mark2} alt="Project" />
                </div>
              </div>

              <div className="col-md-4">
                <div className="project-card">
                  <img src={design} alt="Project" />
                </div>
              </div>

              <div className="col-md-4">
                <div className="project-card">
                  <img src={Mark1} alt="Project" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="py-5 bg-white">
        <div className="container">
          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <small
                className="text-uppercase text-black d-block mb-1"
                style={{ letterSpacing: "6px", fontSize: "12px" }}
              >
                What
              </small>
              <h4 className="fw-bold">Clients Say About Our Work</h4>
            </div>

            {/* ARROWS */}
            <div className="d-flex gap-2">
              <button className="btn fs-5  px-3">
                <ArrowLeft/>
             </button>
              <button className=" btn px-3 fs-5">
                <ArrowRight/>
              </button>
            </div>
          </div>

          {/* TESTIMONIAL CARD */}
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="testimonial-card p-5 position-relative">
                {/* QUOTE ICON */}
                <div className="quote-left">“</div>

                <p className="text-light mb-4">
                  Penatibus etlectus quis sapien nibh fringilla varius elemenm
                  blandit dui miestulum pretium cursusa augue praesent proin
                  justo netus tar vestibulum taciti fringilla ultrices donec
                  netus luctus mus sapien turpis varius libero lines
                </p>

                <hr className="border-secondary" />

                {/* USER */}
                <div className="d-flex align-items-center gap-3">
                  <img
                    src="https://i.pravatar.cc/60"
                    alt="User"
                    className="rounded-circle"
                    width="45"
                    height="45"
                  />
                  <div>
                    <h6 className="mb-0 text-white">Andrew Smith</h6>
                    <small className="text-secondary">CEO at Company</small>
                  </div>
                </div>

                {/* QUOTE ICON RIGHT */}
                <div className="quote-right">”</div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="video-reviews-section py-5">
  <div className="container text-center text-white">

    {/* Heading */}
    <h5 className=" fw-bold mb-4 text-uppercase text-white mb-2">Videos Reviews</h5>

    {/* Videos */}
    <div className="row justify-content-center g-4">

      {/* Video Card */}
      <div className="col-md-5">
        <div className="video-card">
          <img
            src={Video}
            alt="Video Review"
            className="img-fluid rounded-4"
          />

          <div className="play-btn">
            ▶
          </div>
        </div>

        <h6 className="mt-3 mb-0">Andrew Smith</h6>
        <small className="text-white">CEO at Company</small>
      </div>

      {/* Video Card */}
      <div className="col-md-5">
        <div className="video-card">
          <img
            src={Video}
            alt="Video Review"
            className="img-fluid rounded-4"
          />

          <div className="play-btn">
            ▶
          </div>
        </div>

        <h6 className="mt-3 mb-0">Andrew Smith</h6>
        <small className="text-white">CEO at Company</small>
      </div>

    </div>
  </div>
</section>

    </>
  );
}
