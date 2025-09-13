import React, {useState} from 'react'
import axios from 'axios'

export default function Predictor(){
  const [features, setFeatures] = useState('0,0,0,0,0')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  async function submit(){
    setLoading(true)
    const nums = features.split(',').map(x=>parseFloat(x))
    try{
      const resp = await axios.post('/api/predict',{features: nums})
      setResult(resp.data)
    }catch(e){
      setResult({error: e.message})
    }
    setLoading(false)
  }

  return (
    <section className="predictor" style={{padding:'24px 48px'}}>
      <h2>Try the ML model</h2>
      <p>Enter 5 numeric features as comma-separated values (demo model expects 5 features)</p>
      <input style={{width:'420px',padding:'8px',borderRadius:8,marginRight:8}} value={features} onChange={e=>setFeatures(e.target.value)} />
      <button onClick={submit} disabled={loading} className="primary">{loading? 'Running...':'Predict'}</button>
      <div style={{marginTop:12}}>
        <pre style={{background:'#071126',padding:12,borderRadius:8}}>{result? JSON.stringify(result,null,2): 'No result yet'}</pre>
      </div>
    </section>
  )
}
