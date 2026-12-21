import React from 'react';
import HeroChapter from './chapters/HeroChapter';
import Journey from './chapters/Journey';
import Work from './chapters/RealSoftwareChapter';
import PersonalChapters, { Kumrat } from './chapters/PersonalChapters';
import Contact from './chapters/ContactChapter';

export default function StoryContainer() {
  return (
    <>
      <HeroChapter />
      <Journey>
        <Kumrat />
      </Journey>
      <Work />
      <PersonalChapters />
      <Contact />
    </>
  );
}
