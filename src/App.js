// src/App.js
import React, { useState } from 'react';

function App(){
  const [file, setFile] = useState(null);
  const [msg, setMsg] = useState('');
  const [url, setUrl] = useState('');

  const uploadFile = async () => {
    if (!file) { setMsg('Select a file'); return; }

    const formData = new FormData();
    formData.append('file', file);

    try {
      // Local dev: http://127.0.0.1:4000/upload
      // When deployed replace with your Render URL
      const res = await fetch('http://127.0.0.1:4000/upload', {
        method: 'POST',
        body: formData
      });

      const data = await res.json();
      if (!res.ok) {
        setMsg('Upload failed: ' + (data.error || JSON.stringify(data)));
        setUrl('');
        return;
      }

      setMsg('Upload successful!');
      setUrl(data.fileUrl);
    } catch (err) {
      console.error(err);
      setMsg('Network error: could not reach backend');
      setUrl('');
    }
  };

  return (
    <div style={{ textAlign: 'center', marginTop: 60 }}>
      <h2>📤 Simple File Uploader</h2>
      <input type="file" onChange={e => setFile(e.target.files[0])} />
      <br /><br />
      <button onClick={uploadFile}>Upload</button>
      <pre>{msg}</pre>
      {url && (
        <div>
          <p>Uploaded file URL:</p>
          <a href={url} target="_blank" rel="noreferrer">{url}</a>
          {url.match(/\.(jpg|jpeg|png|gif)$/i) && (
            <div style={{marginTop:10}}>
              <img src={url} alt="uploaded" width="250" />
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
