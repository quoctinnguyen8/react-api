import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from 'axios'

async function getRandomCatUrl() {
  const apiKey = 'live_9PDzPh6h0C6SP6h6uOE6paGHVm9KOnIFJLAND80qVWP9XJsoKDjSSklE8pCNWjk2'
  const response = await axios.get('https://api.thecatapi.com/v1/images/search?api_key=' + apiKey)
  return response.data[0].url;
}

function App() {
  const [url, setUrl] = useState('')
  
  return (
    <>
      <div>
        <button onClick={async () => setUrl(await getRandomCatUrl())}>Click để lấy ảnh mèo</button>
      </div>
      <div>
        {url && <img src={url} alt="Ảnh mèo" />}
      </div>
    </>
  )
}

export default App
