import Link from "next/link";

export default function Blogs() {
  return (
    <div className="Blogs_Page">
      <div className="blogs-container">

        {/* -------- First Card -------- */}
        <Link href="/blogs/aws_polly" className="blog-card">
          {/* Left side - gradient box */}
          <div className="blog-card-gradient gradient-firstcard">
            <div className="blog-gradient-text">
              <p>Want To Automate PDF Downloads In Python <span className="highlight">Using Playwright</span></p>
            </div>
          </div>

          {/* Right side - content */}
          <div className="blog-card-content">
            <h2 className="blog-title">
            Want To Automate PDF Downloads In Python Using Playwright?
            </h2>
            <p className="blog-description">
              Learn the essentials of finding and qualifying leads to grow your business.
            </p>
            <p className="blog-date">June 1, 2022</p>
          </div>
        </Link>
      </div>

      {/* -------- Second Card -------- */}
      <div className="blogs-container">
        <Link href="#" className="blog-card">
          {/* Left side - gradient box */}
          <div className="blog-card-gradient gradient-secondcard">
            <div className="blog-gradient-text">
              <p>Everything you need to know about <span className="highlight">connections limit</span></p>
            </div>
          </div>

          {/* Right side - content */}
          <div className="blog-card-content">
            <h2 className="blog-title">
              Everything you need to know about LinkedIn’s connection limits
            </h2>
            <p className="blog-description">
              Find out how LinkedIn limits connections and how it impacts networking.
            </p>
            <p className="blog-date">May 10, 2021</p>
          </div>
        </Link>
      </div>

      {/* -------- third Card -------- */}
      <div className="blogs-container">
        <Link href="#" className="blog-card">
          {/* Left side - gradient box */}
          <div className="blog-card-gradient gradient-thirdcard">
            <div className="blog-gradient-text">
              <p>Everything you need to know about <span className="highlight">connections limit</span></p>
            </div>
          </div>

          {/* Right side - content */}
          <div className="blog-card-content">
            <h2 className="blog-title">
              Everything you need to know about LinkedIn’s connection limits
            </h2>
            <p className="blog-description">
              Find out how LinkedIn limits connections and how it impacts networking.
            </p>
            <p className="blog-date">May 10, 2021</p>
          </div>
        </Link>
      </div>
    </div>
  );
}
