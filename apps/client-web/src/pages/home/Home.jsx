import Navbar from "../../components/layout/Navbar";

import Hero from "../../components/home/Hero";

import SearchSection from "../../components/home/SearchSection";

import Categories from "../../components/home/Categories";

import PopularProviders from "../../components/home/PopularProviders";

import Footer from "../../components/layout/Footer";

const Home = () => {
  return (
    <>
      <Navbar />

      <Hero />

      <SearchSection />

      <Categories />

      <PopularProviders />

      <Footer />
    </>
  );
};

export default Home;