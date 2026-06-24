import { SearchBar } from '../components/SearchBar';
import '../styles/SearchPage.css';
export const SearchPage = () => {
  return (
    <section className="search">
      <h1>Mesin Pencarian JURNAL SINTA INDONESIA. </h1>
      <p>Cari berdasarkan judul artikel, jurnal dan nama institusi</p>
      <SearchBar />
    </section>
  );
};
