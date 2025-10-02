import "./notfound.css";

function NotFound() {
  return (
    <div>
        <h1 className="page-title">Page Not Found</h1>

      <section className="error-container">
        <span>4</span>
        <span>
          <span className="screen-reader-text">0</span>
        </span>
        <span>4</span>
      </section>

      <div className="link-container">
        <a
          target="_blank"
          rel="noreferrer"
          href="https://www.silocreativo.com/en/creative-examples-404-error-css/"
          className="more-link"
        >
         Go to Home page
        </a>
      </div>
    </div>
  );
}

export default NotFound;
