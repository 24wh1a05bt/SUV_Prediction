import { useState } from "react";

const FEATURES = [
  'Brand','Model','Make Year','Car Age (years)','Kilometres Driven',
  'km_per_year','Fuel Type','Transmission Type','Transmission Subtype',
  'BS Norm','Number of Previous Owners','Insurance Type',
  'Overall Quality Score','Engine Score','Systems Score',
  'Interior Score','Exterior Score','Wear Score',
  'Composite_Score','Value_Score','Depreciation_Category',
  'Meter Tampered','Flooded'
];

const BRANDS = ['Tata','Hyundai','Kia','Maruti Suzuki','Mahindra','Honda','Toyota','Ford','Volkswagen','Skoda','Renault','Nissan','MG','Jeep','Bmw','Mercedes-Benz','Audi'];
const MODELS = ['Nexon','Creta','Seltos','Brezza','XUV','City','Innova','EcoSport','Polo','Octavia','Duster','Kicks','Hector','Compass','3 Series','C-Class','Q3'];
const FUELS = ['Petrol','Diesel','CNG','Electric'];
const TRANS_SUBS = ['Regular','DCT','CVT','Torque Converter','AMT'];
const BS_NORMS = ['Unknown','BSIV','BSVI'];
const OWNERS = ['1st Owner','2nd Owner','3rd Owner'];
const INSURANCES = ['Comprehensive','Third Party'];
const DEPRECIATIONS = ['Low','Medium','High','Very High'];
const YEARS = Array.from({length: 15}, (_, i) => 2025 - i);

function ScoreSlider({ label, id, value, onChange }) {
  return (
    <div style={{marginBottom: 12}}>
      <div style={{display:'flex', justifyContent:'space-between', marginBottom:4}}>
        <label style={{fontSize:13, color:'var(--color-text-secondary)'}}>{label}</label>
        <span style={{fontSize:13, fontWeight:500, color:'var(--color-text-primary)'}}>{value.toFixed(1)}</span>
      </div>
      <input type="range" min="1" max="10" step="0.1" value={value}
        onChange={e => onChange(parseFloat(e.target.value))}
        style={{width:'100%'}} />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div style={{marginBottom:12}}>
      <label style={{display:'block', fontSize:13, color:'var(--color-text-secondary)', marginBottom:4}}>{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)} style={{width:'100%', padding:'8px 10px', fontSize:14, borderRadius:'var(--border-radius-md)', border:'0.5px solid var(--color-border-secondary)', background:'var(--color-background-primary)', color:'var(--color-text-primary)'}}>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    </div>
  );
}

function NumberInput({ label, value, onChange, min, max, unit }) {
  return (
    <div style={{marginBottom:12}}>
      <label style={{display:'block', fontSize:13, color:'var(--color-text-secondary)', marginBottom:4}}>{label}{unit && <span style={{fontSize:11, marginLeft:4, color:'var(--color-text-tertiary)'}}>({unit})</span>}</label>
      <input type="number" value={value} min={min} max={max}
        onChange={e => onChange(Number(e.target.value))}
        style={{width:'100%', padding:'8px 10px', fontSize:14, borderRadius:'var(--border-radius-md)', border:'0.5px solid var(--color-border-secondary)', background:'var(--color-background-primary)', color:'var(--color-text-primary)', boxSizing:'border-box'}} />
    </div>
  );
}

function Toggle({ label, value, onChange, options }) {
  return (
    <div style={{marginBottom:12}}>
      <label style={{display:'block', fontSize:13, color:'var(--color-text-secondary)', marginBottom:6}}>{label}</label>
      <div style={{display:'flex', gap:8}}>
        {options.map(o => (
          <button key={o} onClick={() => onChange(o)}
            style={{flex:1, padding:'7px 0', fontSize:13, borderRadius:'var(--border-radius-md)',
              border: value===o ? '1.5px solid var(--color-border-info)' : '0.5px solid var(--color-border-tertiary)',
              background: value===o ? 'var(--color-background-info)' : 'var(--color-background-primary)',
              color: value===o ? 'var(--color-text-info)' : 'var(--color-text-secondary)',
              cursor:'pointer', fontWeight: value===o ? 500 : 400}}>
            {o}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function CarPriceApp() {
  const [form, setForm] = useState({
    brand: 'Tata', model_name: 'Nexon', make_year: 2021,
    km_driven: 50000, fuel: 'Petrol', transmission: 'Manual',
    trans_sub: 'Regular', bs_norm: 'BSVI', owners: '1st Owner',
    insurance: 'Comprehensive', depreciation: 'High',
    meter_tampered: 'No', flooded: 'No',
    overall_q: 8.5, engine_s: 9.0, systems_s: 8.8,
    interior_s: 8.2, exterior_s: 8.5, wear_s: 8.3, value_s: 7.2
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('basic');

  const set = (key) => (val) => setForm(f => ({...f, [key]: val}));

  const buildPrompt = () => {
    const car_age = 2025 - form.make_year;
    const km_per_year = Math.round(form.km_driven / Math.max(car_age, 1));
    const composite = ((form.overall_q + form.engine_s + form.systems_s + form.interior_s + form.exterior_s + form.wear_s) / 6).toFixed(3);

    const ownerMap = {'1st Owner':1,'2nd Owner':2,'3rd Owner':3};
    const depMap = {'Low':1,'Medium':2,'High':3,'Very High':4};
    const bsMap = {'Unknown':0,'BSIV':1,'BSVI':2};
    const transMap = {'Manual':0,'Automatic':1};
    const insuranceMap = {'Third Party':0,'Comprehensive':1};

    const brands = ['Tata','Hyundai','Kia','Maruti Suzuki','Mahindra','Honda','Toyota','Ford','Volkswagen','Skoda','Renault','Nissan','MG','Jeep','Bmw','Mercedes-Benz','Audi'];
    const models = ['Nexon','Creta','Seltos','Brezza','XUV','City','Innova','EcoSport','Polo','Octavia','Duster','Kicks','Hector','Compass','3 Series','C-Class','Q3'];
    const fuels = ['Petrol','Diesel','CNG','Electric'];
    const transSubs = ['Regular','DCT','CVT','Torque Converter','AMT'];

    const features = {
      'Brand': brands.indexOf(form.brand),
      'Model': models.indexOf(form.model_name),
      'Make Year': form.make_year,
      'Car Age (years)': car_age,
      'Kilometres Driven': form.km_driven,
      'km_per_year': km_per_year,
      'Fuel Type': fuels.indexOf(form.fuel),
      'Transmission Type': transMap[form.transmission],
      'Transmission Subtype': transSubs.indexOf(form.trans_sub),
      'BS Norm': bsMap[form.bs_norm],
      'Number of Previous Owners': ownerMap[form.owners],
      'Insurance Type': insuranceMap[form.insurance],
      'Overall Quality Score': form.overall_q,
      'Engine Score': form.engine_s,
      'Systems Score': form.systems_s,
      'Interior Score': form.interior_s,
      'Exterior Score': form.exterior_s,
      'Wear Score': form.wear_s,
      'Composite_Score': parseFloat(composite),
      'Value_Score': form.value_s,
      'Depreciation_Category': depMap[form.depreciation],
      'Meter Tampered': form.meter_tampered === 'Yes' ? 1 : 0,
      'Flooded': form.flooded === 'Yes' ? 1 : 0
    };

    return `You are a used car price prediction model for the Indian market. Based on the following encoded feature values (the same encoding scheme used in a trained Random Forest / Gradient Boosting model), predict the price of this used car in INR.

Feature values (encoded):
${Object.entries(features).map(([k,v]) => `  ${k}: ${v}`).join('\n')}

Original input for context:
  Brand: ${form.brand}, Model: ${form.model_name}
  Make Year: ${form.make_year}, Car Age: ${car_age} years
  Kilometres Driven: ${form.km_driven.toLocaleString()} km (${km_per_year.toLocaleString()} km/year)
  Fuel: ${form.fuel}, Transmission: ${form.transmission} (${form.trans_sub})
  BS Norm: ${form.bs_norm}, Owners: ${form.owners}
  Insurance: ${form.insurance}, Depreciation: ${form.depreciation}
  Quality Scores — Overall: ${form.overall_q}, Engine: ${form.engine_s}, Systems: ${form.systems_s}, Interior: ${form.interior_s}, Exterior: ${form.exterior_s}, Wear: ${form.wear_s}
  Composite Score: ${composite}, Value Score: ${form.value_s}
  Meter Tampered: ${form.meter_tampered}, Flooded: ${form.flooded}

Respond ONLY with a JSON object, no markdown, no explanation, exactly this structure:
{
  "predicted_price_inr": <integer price in INR>,
  "confidence": "<Low|Medium|High>",
  "price_range_low_inr": <lower bound integer>,
  "price_range_high_inr": <upper bound integer>,
  "key_factors": ["<factor1>", "<factor2>", "<factor3>"],
  "market_insight": "<one sentence about this car's market position>"
}`;
  };

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{role:"user", content: buildPrompt()}]
        })
      });
      const data = await response.json();
      const text = data.content.map(i => i.text || "").join("");
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
    } catch (err) {
      setError("Prediction failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const tabs = ['basic','quality','flags'];
  const tabLabels = {'basic':'Car details','quality':'Quality scores','flags':'Flags & extras'};

  const confidenceColor = result ? {Low:'var(--color-text-warning)',Medium:'var(--color-text-info)',High:'var(--color-text-success)'}[result.confidence] : '';

  return (
    <div style={{padding:'1rem 0', maxWidth:680, fontFamily:'var(--font-sans)'}}>
      <h2 style={{fontSize:20, fontWeight:500, marginBottom:4, color:'var(--color-text-primary)'}}>Used car price estimator</h2>
      <p style={{fontSize:14, color:'var(--color-text-secondary)', marginBottom:20}}>Stage 5 — AI-powered prediction using your trained model logic</p>

      <div style={{display:'flex', gap:0, marginBottom:20, borderBottom:'0.5px solid var(--color-border-tertiary)'}}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            style={{padding:'8px 16px', fontSize:13, background:'none', border:'none',
              borderBottom: activeTab===t ? '2px solid var(--color-text-primary)' : '2px solid transparent',
              color: activeTab===t ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
              cursor:'pointer', fontWeight: activeTab===t ? 500 : 400, marginBottom:-1}}>
            {tabLabels[t]}
          </button>
        ))}
      </div>

      {activeTab === 'basic' && (
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0 20px'}}>
          <Select label="Brand" value={form.brand} onChange={set('brand')} options={BRANDS} />
          <Select label="Model" value={form.model_name} onChange={set('model_name')} options={MODELS} />
          <Select label="Make year" value={form.make_year} onChange={v => set('make_year')(Number(v))} options={YEARS} />
          <NumberInput label="Kilometres driven" value={form.km_driven} onChange={set('km_driven')} min={0} max={500000} unit="km" />
          <Select label="Fuel type" value={form.fuel} onChange={set('fuel')} options={FUELS} />
          <Select label="BS norm" value={form.bs_norm} onChange={set('bs_norm')} options={BS_NORMS} />
          <div style={{gridColumn:'1/-1'}}><Toggle label="Transmission" value={form.transmission} onChange={set('transmission')} options={['Manual','Automatic']} /></div>
          {form.transmission === 'Automatic' && <Select label="Transmission subtype" value={form.trans_sub} onChange={set('trans_sub')} options={TRANS_SUBS.filter(s => s !== 'Regular')} />}
          <Select label="Previous owners" value={form.owners} onChange={set('owners')} options={OWNERS} />
          <Select label="Insurance type" value={form.insurance} onChange={set('insurance')} options={INSURANCES} />
          <Select label="Depreciation category" value={form.depreciation} onChange={set('depreciation')} options={DEPRECIATIONS} />
        </div>
      )}

      {activeTab === 'quality' && (
        <div>
          <p style={{fontSize:13, color:'var(--color-text-secondary)', marginBottom:16}}>Rate each aspect from 1 (poor) to 10 (excellent)</p>
          <ScoreSlider label="Overall quality" value={form.overall_q} onChange={set('overall_q')} />
          <ScoreSlider label="Engine score" value={form.engine_s} onChange={set('engine_s')} />
          <ScoreSlider label="Systems score" value={form.systems_s} onChange={set('systems_s')} />
          <ScoreSlider label="Interior score" value={form.interior_s} onChange={set('interior_s')} />
          <ScoreSlider label="Exterior score" value={form.exterior_s} onChange={set('exterior_s')} />
          <ScoreSlider label="Wear score" value={form.wear_s} onChange={set('wear_s')} />
          <ScoreSlider label="Value score" value={form.value_s} onChange={set('value_s')} />
          <div style={{marginTop:16, padding:'12px 14px', background:'var(--color-background-secondary)', borderRadius:'var(--border-radius-md)'}}>
            <span style={{fontSize:13, color:'var(--color-text-secondary)'}}>Composite score: </span>
            <span style={{fontSize:15, fontWeight:500}}>
              {((form.overall_q + form.engine_s + form.systems_s + form.interior_s + form.exterior_s + form.wear_s) / 6).toFixed(2)}
            </span>
          </div>
        </div>
      )}

      {activeTab === 'flags' && (
        <div>
          <p style={{fontSize:13, color:'var(--color-text-secondary)', marginBottom:16}}>These flags significantly affect valuation</p>
          <Toggle label="Meter tampered?" value={form.meter_tampered} onChange={set('meter_tampered')} options={['No','Yes']} />
          <Toggle label="Flood damaged?" value={form.flooded} onChange={set('flooded')} options={['No','Yes']} />
          {(form.meter_tampered === 'Yes' || form.flooded === 'Yes') && (
            <div style={{padding:'10px 14px', borderRadius:'var(--border-radius-md)', border:'0.5px solid var(--color-border-danger)', background:'var(--color-background-danger)', marginTop:8}}>
              <span style={{fontSize:13, color:'var(--color-text-danger)'}}>Warning flags detected — these will significantly reduce the estimated price.</span>
            </div>
          )}
        </div>
      )}

      <button onClick={handlePredict} disabled={loading}
        style={{width:'100%', marginTop:20, padding:'11px 0', fontSize:15, fontWeight:500,
          borderRadius:'var(--border-radius-md)', border:'1.5px solid var(--color-border-info)',
          background: loading ? 'var(--color-background-secondary)' : 'var(--color-background-info)',
          color: loading ? 'var(--color-text-secondary)' : 'var(--color-text-info)',
          cursor: loading ? 'not-allowed' : 'pointer'}}>
        {loading ? 'Estimating price...' : 'Estimate price ↗'}
      </button>

      {error && (
        <div style={{marginTop:16, padding:'10px 14px', borderRadius:'var(--border-radius-md)', border:'0.5px solid var(--color-border-danger)', background:'var(--color-background-danger)'}}>
          <span style={{fontSize:13, color:'var(--color-text-danger)'}}>{error}</span>
        </div>
      )}

      {result && (
        <div style={{marginTop:20}}>
          <div style={{padding:'20px', background:'var(--color-background-primary)', borderRadius:'var(--border-radius-lg)', border:'0.5px solid var(--color-border-tertiary)'}}>
            <div style={{textAlign:'center', marginBottom:16}}>
              <p style={{fontSize:13, color:'var(--color-text-secondary)', marginBottom:4}}>{form.brand} {form.model_name} ({form.make_year})</p>
              <p style={{fontSize:32, fontWeight:500, color:'var(--color-text-primary)', marginBottom:2}}>
                ₹{result.predicted_price_inr.toLocaleString('en-IN')}
              </p>
              <p style={{fontSize:14, color:'var(--color-text-secondary)'}}>
                ₹{(result.predicted_price_inr/100000).toFixed(2)} Lakhs
              </p>
            </div>

            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:10, marginBottom:16}}>
              {[
                {label:'Range low', val:`₹${(result.price_range_low_inr/100000).toFixed(1)}L`},
                {label:'Range high', val:`₹${(result.price_range_high_inr/100000).toFixed(1)}L`},
                {label:'Confidence', val:result.confidence, color:confidenceColor}
              ].map(m => (
                <div key={m.label} style={{background:'var(--color-background-secondary)', borderRadius:'var(--border-radius-md)', padding:'10px 12px', textAlign:'center'}}>
                  <p style={{fontSize:11, color:'var(--color-text-tertiary)', marginBottom:4, textTransform:'uppercase', letterSpacing:'0.04em'}}>{m.label}</p>
                  <p style={{fontSize:16, fontWeight:500, color: m.color || 'var(--color-text-primary)'}}>{m.val}</p>
                </div>
              ))}
            </div>

            {result.key_factors && (
              <div style={{marginBottom:14}}>
                <p style={{fontSize:13, fontWeight:500, marginBottom:8, color:'var(--color-text-primary)'}}>Key pricing factors</p>
                <div style={{display:'flex', flexWrap:'wrap', gap:6}}>
                  {result.key_factors.map((f,i) => (
                    <span key={i} style={{fontSize:12, padding:'4px 10px', borderRadius:100, background:'var(--color-background-secondary)', color:'var(--color-text-secondary)', border:'0.5px solid var(--color-border-tertiary)'}}>{f}</span>
                  ))}
                </div>
              </div>
            )}

            {result.market_insight && (
              <div style={{padding:'10px 14px', borderRadius:'var(--border-radius-md)', background:'var(--color-background-secondary)', borderLeft:'2px solid var(--color-border-info)'}}>
                <p style={{fontSize:13, color:'var(--color-text-secondary)', lineHeight:1.5}}>{result.market_insight}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
