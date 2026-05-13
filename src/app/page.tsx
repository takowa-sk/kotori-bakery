import Hero from '@/components/sections/top/Hero';
import Concept from '@/components/sections/top/Concept';
import Recommend from '@/components/sections/top/Recommend';
import OwnerStory from '@/components/sections/top/OwnerStory';
import Atmosphere from '@/components/sections/top/Atmosphere';
import Info from '@/components/sections/top/Info';
import NewsList from '@/components/sections/top/NewsList';

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Concept />
      <Recommend />
      <OwnerStory />
      <Atmosphere />
      <Info />
      <NewsList />
    </div>
  );
}
