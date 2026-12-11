import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Sessions from '@/components/sections/Sessions';
import Floor from '@/components/sections/Floor';
import Lessons from '@/components/sections/Lessons';
import Skates from '@/components/sections/Skates';
import Seasons from '@/components/sections/Seasons';
import Parties from '@/components/sections/Parties';
import Booth from '@/components/sections/Booth';
import Faq from '@/components/sections/Faq';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Sessions />
        <Floor />
        <Lessons />
        <Skates />
        <Seasons />
        <Parties />
        <Booth />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
