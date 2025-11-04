'use client'

import React from 'react';

const BackgroundStyle = () => {
  return (
    <style jsx global>{`
      body {
        background-image: url('/lines/mainline.png');
        background-repeat: no-repeat;
        background-size: 100vw 100vh;
      }
    `}</style>
  );
};

export default BackgroundStyle;
