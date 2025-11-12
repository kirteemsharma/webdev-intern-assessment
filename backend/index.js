/*
  Simple Express API for the assessment.
  - GET /api/universities
  - GET /api/universities/:id
  - POST /api/leads    (stores temporarily and optionally forwards to Pipedream)
  Keep it small and human-readable.
*/
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fetch = require('node-fetch');
const app = express();
app.use(cors());
app.use(bodyParser.json());
const PORT = process.env.PORT || 4000;

const universities = [
  {
    id: 'riverside',
    name: 'Riverside Private University',
    overview: 'Urban campus with industry-linked programs.',
    courses: [
      {code:'BTECH', title:'B.Tech Computer Science', fee:{min:250000, max:450000}},
      {code:'BBA', title:'BBA (Management)', fee:{min:90000, max:180000}}
    ],
    placements: {rate:70, topCompanies:['Infosys','TCS','Accenture']}
  },
  {
    id: 'maplewood',
    name: 'Maplewood Institute of Technology',
    overview: 'Institute focused on practical engineering skills.',
    courses: [
      {code:'BTECH', title:'B.Tech Mechanical', fee:{min:220000, max:400000}},
      {code:'BSC', title:'BSc Data Science', fee:{min:120000, max:240000}}
    ],
    placements: {rate:68, topCompanies:['Wipro','Zoho','IBM']}
  }
];

let leads = []; // in-memory for demo

app.get('/api/universities', (req,res)=> res.json(universities));

app.get('/api/universities/:id', (req,res)=>{
  const u = universities.find(x=>x.id===req.params.id);
  if(!u) return res.status(404).json({error:'Not found'});
  res.json(u);
});

// Accept leads and optionally forward to Pipedream endpoint if PIPEDREAM_URL env var is set
app.post('/api/leads', async (req,res)=>{
  try{
    const lead = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      ...req.body
    };
    leads.push(lead);
    // Forward if endpoint set
    if(process.env.PIPEDREAM_URL){
      try{
        await fetch(process.env.PIPEDREAM_URL, {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify(lead)
        });
      }catch(e){
        console.log('Forwarding failed', e.message);
      }
    }
    return res.json({ok:true, leadId: lead.id});
  }catch(err){
    return res.status(500).json({error:'server error'});
  }
});

// small endpoint to inspect stored leads (for assessment/demo)
app.get('/api/leads', (req,res)=> res.json({count: leads.length, data: leads}));

app.listen(PORT, ()=> console.log('Server running on port', PORT));
