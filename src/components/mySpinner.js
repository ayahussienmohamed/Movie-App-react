function MySpinner() {
  return (
    <div className="text-center my-5">
      <div className="spinner-border text-warning" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>
  );
}

export default MySpinner;
