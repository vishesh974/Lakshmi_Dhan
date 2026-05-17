import React, { useState, useEffect } from 'react'
import RefreshPage from '../component/Refresh'
import Upperpage from '../component/upperpage'
import Second from '../component/second'
import Thirsd from '../component/thirsd'
import Fourth from '../component/fourth'
import Five from '../component/five'
import Six from '../component/six'
import Seven from '../component/seven'

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <RefreshPage />;
  }

  return (
    <div className='w-full overflow-x-hidden'>
      <Upperpage />
      <Second />
      <Thirsd />
      <Fourth />
      <Five />
      <Six />
      <Seven />
    </div>
  )
}

export default App