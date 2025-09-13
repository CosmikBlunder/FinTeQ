const express = require('express')
const cors = require('cors')
const axios = require('axios')

const app = express()
app.use(cors())
app.use(express.json())

const ML_SERVICE = process.env.ML_SERVICE_URL || 'http://127.0.0.1:5001'

app.get('/api/health', (req, res) => res.json({status:'ok'}))

app.post('/api/predict', async (req, res) => {
  try{
    const resp = await axios.post(`${ML_SERVICE}/predict`, req.body)
    res.json(resp.data)
  }catch(e){
    console.error(e.message)
    res.status(500).json({error:'ml-service-failed', detail: e.message})
  }
})

app.listen(4000, ()=> console.log('Backend listening on http://localhost:4000'))
