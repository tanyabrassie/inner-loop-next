import styled from 'styled-components';
import dataZooms from '../images/localhost.webp';
import trianglePile from '../images/triangle-pile.webp';
import spacehouse from '../images/SpaceHouse.webp';
import society from '../images/society.webp';
import natureBlur from '../images/nature-blur.webp';
import stretchPeach from '../images/stretch-peach.webp';
import toxicEarth from '../images/radioactive-land.webp';
import sexyBook from '../images/sexy-book.webp';
import spaceTrashSpread from '../images/space-trash-spread.webp';
import posturePoster from '../images/posture-scan.webp';
import learningPoster from '../images/learning.webp';
import eyePoster from '../images/eye-doctor.webp';
import bikePoster from '../images/SupportProtectedBikeLanes-Slim.jpg';
import walkableCity from '../images/walkable-city-purple-slim.jpg';

import userFriendly from '../images/user-friendly.webp';
import eWasteSpread from '../images/e-waste-spread.png';
import spaceTrashCover from '../images/space-trash-cover.webp';
import toxicLagoonsSpread from '../images/toxic-lagoons-southern-spread.jpg';
import bloomers from '../images/bloomers.webp';
import bloomersTwo from '../images/bloomers2.jpg';
import leisurePoster from '../images/leisure.webp';
import materialsSpread from '../images/materials-spread.webp';
import cooperationPoster from '../images/Cooperation-blue.jpg';
import bloomers2025 from '../images/bloomers-poster-2025.webp';
import itakeBus from '../images/itakebus.jpg';
import datacenterspread from '../images/data-center-spread.jpg';
import photosynthesis from '../images/photosynthesis.jpg';
import streetTree from '../images/water-street-tree.jpg';
import benFranklin from '../images/ben-franklin-poster.jpg';
import srt from '../images/srt-poster.jpg';

import NextImage from 'next/image';

const ContentContainer = styled.div`
  padding: 20px;
  background-color: black;
  /* background-color: #161616; */
  columns: 200px 2;
  min-height: 100vh;
`;

const Image = styled(NextImage)`
  width: 100%;
  height: 100%;
  padding: 20px;
  /* mix-blend-mode: screen; */
`;

const Text = styled.strong`
  padding: 30px 10px;
  display: inline-block;
`;

export const RecentPrintContent = () => {
  return (
    <ContentContainer>
       <Image
        loading={'eager'}
        preload
        src={srt}
        alt='Schuylkill River Trail poster'
      />
       <Image
        loading={'eager'}
        preload
        src={benFranklin}
        alt='Ben Franklin Bridge poster'
      />
    
      <Image
        loading={'eager'}
        preload
        src={photosynthesis}
        alt='Photosynthesis poster'
      />
      <Image
        loading={'eager'}
        preload
        src={bloomers2025}
        alt='Bloomers, flowers in a vase'
      />
      
      <Image
        loading={'eager'}
        preload
        src={walkableCity}
        alt='Philly, a walkable city! poster'
      />
      <Image
        loading={'eager'}
        preload
        src={itakeBus}
        alt='Cooperation poster'
      />
      <Image
        loading={'eager'}
        preload
        src={bloomersTwo}
        alt='Blooming Flowers'
      />

      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 25vw'
        src={spaceTrashSpread}
        preload
        alt='image of Space Trash zine.'
      />
       
      <Image
        loading={'eager'}
        preload
        src={toxicEarth}
        alt='Radioactive Land Poster'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 25vw'
        src={eyePoster}
        preload
        alt='image of poster with an eye inspired imagery.'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 25vw'
        src={posturePoster}
        preload
        alt='image of Poster poster'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 25vw'
        src={spaceTrashSpread}
        preload
        alt='image of Space Trash zine.'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 25vw'
        src={toxicLagoonsSpread}
        preload
        alt='Image of inside spread of Toxic Lagoons zine'
      />
      

<Image
        loading={'eager'}
        preload
        src={streetTree}
        alt='Water your Street Tree PSA Poster'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 25vw'
        src={trianglePile}
        preload
        alt='triangle pile poster image'
      />
      {/* <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 25vw'
        src={learningPoster}
        preload
        alt='image of Learning Poster'
      /> */}

      <Image
        loading={'eager'}
        preload
        src={bikePoster}
        alt='Support Protected Bike Lanes Poster'
      />
      <Image
        loading={'eager'}
        preload
        src={datacenterspread}
        alt='data centers zine, inside spread'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 25vw'
        src={natureBlur}
        preload
        alt='image of Nature Blur Poster'
      />
      <Image
        loading={'eager'}
        preload
        src={materialsSpread}
        alt='Materials zine inside spread.'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 0200px) 50vw'
        src={leisurePoster}
        preload
        alt='scan of an inside spread of e-waste zine.'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 0200px) 50vw'
        src={spaceTrashCover}
        preload
        alt='Space Trash Zine cover'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 50vw'
        src={sexyBook}
        preload
        alt='image of poster with an illustration of a sexy book on it.'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 50vw'
        src={eWasteSpread}
        preload
        alt='scan of an inside spread of e-waste zine.'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 50vw'
        src={dataZooms}
        preload
        alt='image of Data Zooms poster'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 0200px) 50vw'
        src={spacehouse}
        preload
        alt='image of Space House poster'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1000px) 50vw'
        src={userFriendly}
        preload
        alt='scan of an user friendly zine cover.'
      />
      <Image
        loading={'eager'}
        sizes='(max-width: 768px) 100vw, (max-width: 1200px0 50vw'
        src={society}
        preload
        alt='image of Society poster'
      />
      <Text>...more coming soon!</Text>
    </ContentContainer>
  );
};
