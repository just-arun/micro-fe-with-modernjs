import { Helmet } from '@modern-js/runtime/head';
import './index.css';

import { lazy, Suspense } from 'react';

// @ts-ignore
import { Button } from 'client/Button';
import ErrorBoundary from '@/components/ErrorBoundary';


const Index = () => (
  <div className="container-box">
    <h1>Shell</h1>
    <div>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Fugiat quisquam, quo facilis blanditiis omnis nihil optio, magni porro debitis quas velit facere corrupti sapiente ullam! Ullam harum dolorum sapiente blanditiis.</p>

<ErrorBoundary>
      <Suspense fallback={<div>Loading...</div>}>
        <Button >click me</Button> <br /> <br />
        <Button ></Button> <br /> <br />
      </Suspense>
</ErrorBoundary>



    </div>
  </div>
);

export default Index;
