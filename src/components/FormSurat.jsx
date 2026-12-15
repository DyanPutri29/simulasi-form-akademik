function FormSurat({
  surat,
  handleSurat,
  submitSurat,
  resetSurat,
  hasil,
}) {
  return (
    <div className="form-card">
      <h2>2. Form Pengajuan Surat</h2>
      <form onSubmit={submitSurat}>
        <div className="form-group">
          <label>Nama Mahasiswa</label>
          <input
            type="text"
            name="nama"
            value={surat.nama}
            onChange={handleSurat}
            placeholder="Masukkan nama"
            required
          />
        </div>

        <div className="form-group">
          <label>Jenis Surat</label>
          <select
            name="jenisSurat"
            value={surat.jenisSurat}
            onChange={handleSurat}
            required
          >
            <option value="">-- Pilih Jenis Surat --</option>
            <option value="Surat Keterangan Aktif Kuliah">
              Surat Keterangan Aktif Kuliah
            </option>
            <option value="Surat Pengantar Magang / PKL">
              Surat Pengantar Magang / PKL
            </option>
            <option value="Surat Izin Penelitian">Surat Izin Penelitian</option>
            <option value="Surat Cuti Akademik">Surat Cuti Akademik</option>
          </select>
        </div>

        <div className="form-group">
          <label>Tanggal Pengajuan</label>
          <input
            type="date"
            name="tanggal"
            value={surat.tanggal}
            onChange={handleSurat}
            required
          />
        </div>

        <div className="form-group">
          <label>Keperluan</label>
          <textarea
            name="keperluan"
            value={surat.keperluan}
            onChange={handleSurat}
            placeholder="Jelaskan keperluan pengajuan surat"
            rows="3"
            required
          />
        </div>

        <div className="button-group">
          <button type="submit" className="btn-primary">
            Ajukan Surat
          </button>
          <button type="button" className="btn-secondary" onClick={resetSurat}>
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil">
          <h3>Hasil Pengajuan Surat:</h3>
          <p><strong>Nama:</strong> {hasil.nama}</p>
          <p><strong>Jenis Surat:</strong> {hasil.jenisSurat}</p>
          <p><strong>Tanggal Pengajuan:</strong> {hasil.tanggal}</p>
          <p><strong>Keperluan:</strong> {hasil.keperluan}</p>
        </div>
      )}
    </div>
  );
}

export default FormSurat;