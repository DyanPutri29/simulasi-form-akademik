function FormFeedback({
  feedback,
  handleFeedback,
  submitFeedback,
  resetFeedback,
  hasil,
}) {
  return (
    <div className="form-card">
      <h2>3. Form Kritik dan Saran</h2>
      <form onSubmit={submitFeedback}>
        <div className="form-group">
          <label>Nama</label>
          <input
            type="text"
            name="nama"
            value={feedback.nama}
            onChange={handleFeedback}
            placeholder="Masukkan nama"
            required
          />
        </div>

        <div className="form-group">
          <label>Penilaian Layanan</label>
          <select
            name="penilaian"
            value={feedback.penilaian}
            onChange={handleFeedback}
            required
          >
            <option value="">-- Pilih Penilaian --</option>
            <option value="Sangat Baik">Sangat Baik</option>
            <option value="Baik">Baik</option>
            <option value="Cukup">Cukup</option>
            <option value="Kurang">Kurang</option>
          </select>
        </div>

        <div className="form-group">
          <label>Kritik dan Saran</label>
          <textarea
            name="pesan"
            value={feedback.pesan}
            onChange={handleFeedback}
            placeholder="Tulis kritik dan saran Anda"
            rows="3"
            required
          />
        </div>

        <div className="button-group">
          <button type="submit" className="btn-primary">
            Kirim Feedback
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={resetFeedback}
          >
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil">
          <h3>Hasil Kritik dan Saran:</h3>
          <p><strong>Nama:</strong> {hasil.nama}</p>
          <p><strong>Penilaian Layanan:</strong> {hasil.penilaian}</p>
          <p><strong>Pesan:</strong> {hasil.pesan}</p>
        </div>
      )}
    </div>
  );
}

export default FormFeedback;