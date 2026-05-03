import { useState, useRef } from "react";
import bookImg from "../assets/image 5.svg";

function AddBook() {
  const [coverPreview, setCoverPreview] = useState(null);
  const fileInputRef = useRef(null);

  const [form, setForm] = useState({
    title: "Ulug'bek Hazinasi",
    pages: "",
    year: "",
    price: "",
    country: "",
    author: "",
    description: "",
  });

  const handleCoverChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setCoverPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Book data:", { ...form, cover: coverPreview });
    alert("Book created successfully!");
  };

  return (
    <div style={styles.page}>
      <div style={styles.left}>
        <div style={styles.coverWrapper}>
          {coverPreview ? (
            <img src={coverPreview} alt="Book cover" style={styles.coverImg} />
          ) : (
            <img src={bookImg} alt="Book cover" style={styles.coverImg} />
          )}
          <div style={styles.coverPlaceholder}>
            <svg
              width="48"
              height="48"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#aaa"
              strokeWidth="1.5"
            >
              <rect x="3" y="2" width="14" height="20" rx="2" />
              <path d="M7 6h6M7 10h6M7 14h4" />
            </svg>
            <span style={styles.placeholderText}>Book Cover</span>
          </div>
        </div>
        <p style={styles.coverName}>
          {coverPreview
            ? form.title || "Ulug'bek hazinasi"
            : "Ulug'bek hazinasi"}
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={handleCoverChange}
        />
        <button
          style={styles.uploadBtn}
          onClick={() => fileInputRef.current.click()}
          type="button"
        >
          Upload cover
        </button>
      </div>

      <div style={styles.right}>
        <h2 style={styles.heading}>Add book</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          {[
            { name: "title", placeholder: "Title" },
            { name: "pages", placeholder: "Pages", type: "number" },
            { name: "year", placeholder: "Year", type: "number" },
            { name: "price", placeholder: "Price", type: "number" },
            { name: "country", placeholder: "Country" },
            { name: "author", placeholder: "Author" },
          ].map((field) => (
            <input
              key={field.name}
              name={field.name}
              type={field.type || "text"}
              placeholder={field.placeholder}
              value={form[field.name]}
              onChange={handleChange}
              style={styles.input}
            />
          ))}

          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            style={{ ...styles.input, resize: "vertical", height: "90px" }}
          />

          <button type="submit" style={styles.createBtn}>
            Create
          </button>
        </form>
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    width: "100%",
    background: "#ffffff",
    fontFamily: "'Segoe UI', sans-serif",
  },

  left: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "16px",
    background: "#f5f6fa",
    padding: "40px 20px",
  },
  coverWrapper: {
    width: "300px",
    height: "482px",
    borderRadius: "14px",
    overflow: "hidden",
  },
  coverImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  },
  coverPlaceholder: {
    width: "100%",
    height: "100%",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
  },
  placeholderText: {
    fontSize: "13px",
    color: "#bbb",
  },
  coverName: {
    fontSize: "24px",
    fontWeight: "900",
    color: "#1a1a1a",
    textAlign: "center",
    margin: 0,
  },
  uploadBtn: {
    background: "#1a2744",
    color: "#fff",
    border: "none",
    borderRadius: "30px",
    padding: "12px 36px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },

  right: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    padding: "40px 48px",
    background: "#ffffff",
  },
  heading: {
    fontSize: "26px",
    fontWeight: "800",
    color: "#1a1a1a",
    margin: "0 0 24px 0",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    width: "100%",
    maxWidth: "440px",
  },
  input: {
    width: "100%",
    padding: "13px 16px",
    border: "1.5px solid #e0e0e0",
    borderRadius: "10px",
    fontSize: "14px",
    color: "#333",
    outline: "none",
    background: "#fafafa",
    boxSizing: "border-box",
  },
  createBtn: {
    background: "#1a2744",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "15px",
    fontSize: "16px",
    fontWeight: "700",
    cursor: "pointer",
    marginTop: "6px",
  },
};

export default AddBook;
