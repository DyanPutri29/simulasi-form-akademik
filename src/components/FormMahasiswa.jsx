function FormMahasiswa({
  mahasiswa,
  handleMahasiswa,
  submitMahasiswa,
  resetMahasiswa,
  hasil,
}) {
  return (
    <div className="form-card">
      <h2>1. Form Data Mahasiswa</h2>
      <form onSubmit={submitMahasiswa}>
        <div className="form-group">
          <label>Nama Lengkap</label>
          <input
            type="text"
            name="nama"
            value={mahasiswa.nama}
            onChange={handleMahasiswa}
            placeholder="Masukkan nama lengkap"
            required
          />
        </div>

        <div className="form-group">
          <label>NIM</label>
          <input
            type="text"
            name="nim"
            value={mahasiswa.nim}
            onChange={handleMahasiswa}
            placeholder="Masukkan NIM"
            required
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={mahasiswa.email}
            onChange={handleMahasiswa}
            placeholder="Masukkan email"
            required
          />
        </div>

        <div className="form-group">
          <label>Program Studi</label>
          <select
            name="prodi"
            value={mahasiswa.prodi}
            onChange={handleMahasiswa}
            required
          >
            <option value="">-- Pilih Program Studi --</option>
            <option value="Teknologi Rekayasa Perangkat Lunak">
              Teknologi Rekayasa Perangkat Lunak
            </option>
            <option value="Teknik Informatika">Teknik Informatika</option>
            <option value="Sistem Informasi">Sistem Informasi</option>
            <option value="Teknik Komputer">Teknik Komputer</option>
          </select>
        </div>

        <div className="form-group">
          <label>Jenis Kelamin</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="gender"
                value="Laki-laki"
                checked={mahasiswa.gender === "Laki-laki"}
                onChange={handleMahasiswa}
                required
              />{" "}
              Laki-laki
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Perempuan"
                checked={mahasiswa.gender === "Perempuan"}
                onChange={handleMahasiswa}
              />{" "}
              Perempuan
            </label>
          </div>
        </div>

        <div className="button-group">
          <button type="submit" className="btn-primary">
            Simpan Data
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={resetMahasiswa}
          >
            Reset
          </button>
        </div>
      </form>

      {hasil && (
        <div className="hasil">
          <h3>Hasil Data Mahasiswa:</h3>
          <p><strong>Nama:</strong> {hasil.nama}</p>
          <p><strong>NIM:</strong> {hasil.nim}</p>
          <p><strong>Email:</strong> {hasil.email}</p>
          <p><strong>Program Studi:</strong> {hasil.prodi}</p>
          <p><strong>Jenis Kelamin:</strong> {hasil.gender}</p>
        </div>
      )}
    </div>
  );
}

export default FormMahasiswa;